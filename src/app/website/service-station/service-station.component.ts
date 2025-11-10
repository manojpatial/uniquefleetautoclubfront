import { Component, OnInit } from '@angular/core';
import { DataService } from './data.service';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { apis } from 'src/environments/environment'
import { Loader } from '@googlemaps/js-api-loader'
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-service-station',
  templateUrl: './service-station.component.html',
  styleUrls: ['./service-station.component.scss']
})
export class ServiceStationComponent implements OnInit {
  serviceStations: any = []
  isLoading: boolean = false
  spinnerSVG = '/assets/images/rolling-main.svg'

  //for map
  googleMap: any
  lat: any = 24.7136
  lng: any = 46.6753
  radius: number = 25
  mouseEventLat: any
  mouseEventLng: any
  //map: google.maps.Map
  markers: google.maps.Marker[] = []
  marker: google.maps.Marker | null = null
  name: any = ''
  geocoder: google.maps.Geocoder
  isCollapsed = false
  mapStatus: boolean = false

  searchKeyword = '';
  searchKeyword$: Subject<string> = new Subject<string>();
  searchKeywordSub: any;
  id: any = -1;

  //for text search map
  map: any;
  center: any;
  latitude: any
  longitude: any

  title: any = ''
  searchStation: any = ''
  titleSelected: boolean = false
  constructor(public ds: DataService,
    public api: ApiService
  ) { }

  ngOnInit() {

    this.searchKeywordSub = this.searchKeyword$
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((searchKeyword) => {
        //this.filters.page = 1;
        this.getServiceStationsList();
      });

    this.getServiceStationsList();

    // setTimeout(() => {
    //     this.initMap()
    // }, 3000)

  }


  ngAfterViewInit(): void {
    this.getCurrentLocation()

  }

  ngOnDestroy(): void {
    this.searchKeywordSub.unsubscribe();
  }

  searchKeywordChange(value: string) {
    this.searchKeyword$.next(value)
  }


  getServiceStationsList() {
    this.ds.getStations({ keyword: this.searchKeyword }).subscribe((resp: any) => {
      if (resp.success) {
        this.isLoading = false;
        this.serviceStations = resp.data;

      }
    });
  }

  getCurrentLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          //  this.latitude = position.coords.latitude;
          //this.longitude = position.coords.longitude;
          // console.log(`Latitude: ${this.latitude}, Longitude: ${this.longitude}`);
        },
        (error) => {
          console.log('No results');
        }
      );
    } else {
      console.log('Geolocation is not supported by this browser.');
    }
  }

  async initMap() {
    const { Map } = await google.maps.importLibrary("maps") as google.maps.MapsLibrary;

    // this.center = { lat: this.latitude, lng: this.longitude };

    this.map = new Map(document.getElementById('map') as HTMLElement, {
      center: this.center,
      zoom: 11,
      mapId: 'DEMO_MAP_ID',
    });

    this.findPlaces();
  }

  async findPlaces() {
    const { Place } = await google.maps.importLibrary("places") as google.maps.PlacesLibrary;
    const { AdvancedMarkerElement } = await google.maps.importLibrary("marker") as google.maps.MarkerLibrary;

    const request = {
      textQuery: this.title,
      fields: ['displayName', 'location', 'fuelOptions'],
      maxResultCount: 50,
      useStrictTypeFiltering: false,
    };

    //@ts-ignore
    const { places } = await Place.searchByText(request);

    if (places.length) {
      const { LatLngBounds } = await google.maps.importLibrary("core") as google.maps.CoreLibrary;
      const bounds = new LatLngBounds();

      // Create a single InfoWindow to reuse for each marker
      const infoWindow = new google.maps.InfoWindow();

      // Loop through and get all the results.
      places.forEach((place) => {
        const markerView = new AdvancedMarkerElement({
          map: this.map,
          position: place.location,
          title: place.displayName,
        });

        // Add click event listener for the marker
        markerView.addListener("click", () => {
          const lat = place.location.lat();
          const lng = place.location.lng();

          // Construct the Google Maps URL with correct query parameters for latitude and longitude
          const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

          infoWindow.setContent(`
            <div style="display: block; padding: 10px; height: 100px; box-sizing: border-box;">
              <div style="text-align: left;">
                <strong>${place.displayName}</strong><br>
                Location: ${lat}, ${lng}<br>
              </div>
              <div style="position: absolute; bottom: 10px;">
                <a href="${googleMapsUrl}" target="_blank" style="color: blue; text-decoration: underline;">
                  View on Google Maps
                </a>
              </div>
            </div>
          `);

          infoWindow.open(this.map, markerView); // Open the InfoWindow
        });

        bounds.extend(place.location as google.maps.LatLng);
      });

      this.map.fitBounds(bounds);
    } else {
      console.log('No results');
    }
  }



  // This method will open the detail box with the place information
  // openDetailBox(place: any) {
  //   // Implement your logic to show the detail box
  //   console.log("Opening detail box for: ", place.displayName);
  // }

  getServiceStation(title: any) {
    this.titleSelected = true
    this.title = title
    this.initMap()
  }

  /* initMap(index: number): void {
     this.mapStatus = true
    
     const loader = new Loader({
       apiKey: apis.googleApiKey,
       version: 'weekly',
       libraries: ['drawing'] // Removed 'places'
     });
  
     loader.load().then(() => {
       this.map = new google.maps.Map(document.getElementById('map') as HTMLElement, {
         center: new google.maps.LatLng(this.lat, this.lng),
         zoom: 17,
         mapTypeControl: false,
         fullscreenControl: false,
         streetViewControl: false,
         zoomControl: false,
         keyboardShortcuts: false
       });
  
       this.map.addListener('click', (mapsMouseEvent: any) => {
         this.mouseEventLat = mapsMouseEvent.latLng.lat();
         this.mouseEventLng = mapsMouseEvent.latLng.lng();
  
         this.lat = this.mouseEventLat;
         this.lng = this.mouseEventLng;
  
         this.getReverseGeocodingData(this.mouseEventLat, this.mouseEventLng);
       });
  
       const currentlatlng = { lat: this.lat, lng: this.lng };
       const iconCurrent = '/assets/images/currentIcon.png';
       const marker = new google.maps.Marker({
         position: currentlatlng,
         map: this.map,
         icon: iconCurrent
       });
  
       this.marker = marker;
     });
   }*/

  // getReverseGeocodingData(lat: any, lng: any) {
  //   var latlng = { lat: lat, lng: lng }

  //   // This is making the Geocode request
  //   var geocoder = new google.maps.Geocoder()
  //   geocoder.geocode({ location: latlng }, (results, status) => {
  //     if (status !== google.maps.GeocoderStatus.OK) {
  //       alert(status)
  //     }
  //     // This is checking to see if the Geoeode Status is OK before proceeding
  //     if (status == google.maps.GeocoderStatus.OK) {
  //       const result: any = results

  //       this.lat = this.mouseEventLat,
  //         this.lng = this.mouseEventLng,
  //         this.addMarkers({ lat: this.lat, lng: this.lng })
  //     }

  //   })
  // }

  // addMarkers(val: any) {

  //   const iconImg = '/assets/images/currentIcon.png'
  //   const latlngMarker = { lat: +val.lat, lng: +val.lng }

  //   const marker = new google.maps.Marker({
  //     position: latlngMarker,
  //     icon: iconImg,
  //     map: this.map
  //     // beesData: val
  //   })

  //   if (this.marker) {
  //     this.marker.setMap(null)
  //   }

  //   this.marker = marker
  //   // this.mapStatus = true
  // }
  // getAddress(place: any) {
  //   let route: any, locality: any, state: any, country: any, address1: any, postcode: any
  //   for (const component of place.address_components as google.maps.GeocoderAddressComponent[]) {
  //     const componentType = component.types[0]
  //     switch (componentType) {
  //       case 'street_number': {
  //         address1 = `${component.long_name}`
  //         break
  //       }
  //       case 'postal_code': {
  //         postcode = `${component.long_name}${postcode}`
  //         break
  //       }
  //       case 'route': {
  //         route = `${component.long_name}`
  //         break
  //       }

  //       case 'postal_code_suffix': {
  //         postcode = `${postcode}-${component.long_name}`
  //         break
  //       }

  //       case 'locality': {
  //         locality = component.long_name
  //         break
  //       }
  //       case 'administrative_area_level_1': {
  //         state = component.short_name
  //         break
  //       }

  //       case 'country': {
  //         country = component.short_name
  //         break
  //       }
  //     }
  //   }
  //   return place.name + ', ' + route + ', ' + locality + ', ' + state + ', ' + country
  // }

  // getFilterAddress(place: any) {
  //   const addressComponents = place.address_components;
  //   let address = '';

  //   for (let i = 0; i < addressComponents.length; i++) {
  //     const component = addressComponents[i];
  //     const componentValue = component.long_name || component.short_name;
  //     if (componentValue && componentValue !== 'undefined') {
  //       if (i === addressComponents.length - 1) {
  //         address += componentValue;
  //       } else {
  //         address += componentValue + ', ';
  //       }
  //     }
  //   }

  //   return address;
  // }
}
