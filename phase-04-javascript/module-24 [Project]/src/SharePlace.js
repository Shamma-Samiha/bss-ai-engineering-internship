import {Modal} from '.UI/Modal';
import { Map } from './UI/Map';

class PlaceFinder {
  constructor() {
    const addressForm = document.querySelector('form');
    const locateUserBtn = document.getElementById('locate-btn');

    locateUserBtn.addEventListener('click', this.locateUserHandler.bind(this));
    addressForm.addEventListener('submit', this.findAddressHandler.bind(this));
  }



  selectPlace(coordinates) {
      if (this.map) {
        this.map.render(coordinates);
      } 
      else {
        this.map = new Map(coordinates);
      }
    }



  locateUserHandler() {

    if (!navigator.geolocation) { // browser e support kore kina checking, fallback dilam
      alert(
        'Location feature is not available in your browser - please use a more modern browser or manually enter an address.'
      );
      return;
    }

    const modal = new Modal('loading-modal-content', 'Loading location - please wait.');
    modal.show();

    navigator.geolocation.getCurrentPosition( // get current position of the user
      
      successResult => { // succesfully location paile
        modal.hide();
        const coordinates = {
          lat: successResult.coords.latitude + Math.random() * 50,
          lng: successResult.coords.longitude + Math.random() * 50,
        };
        this.selectPlace(coordinates);
      },

      error => { // jodi location paite fail kori, then
        modal.hide();
        alert(
          'Could not locate you unfortunately. Please enter an address manually!'
        );
      }
    );
  }

  findAddressHandler() {}
}

const placeFinder = new PlaceFinder();