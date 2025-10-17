import { Component } from '@angular/core';

import { Lightbox } from 'ngx-lightbox';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  // styleUrls: ['./app.css']
  styles: [`
	.imgcontainer {
	  max-width: 1170px;
	  width: 100%;
	  padding-right: 15px;
	  padding-left: 15px;
	  margin-right: auto;
	  margin-left: auto;
	}

	.imgcontainer .gallery img {
	  float: left;
	  width: 20%;
	  height: auto;
	  border: 2px solid #fff;
	  -webkit-transition: -webkit-transform .15s ease;
	  -moz-transition: -moz-transform .15s ease;
	  -o-transition: -o-transform .15s ease;
	  -ms-transition: -ms-transform .15s ease;
	  transition: transform .15s ease;
	  position: relative;
	}
  `]
})
export class App {
  
  _albums: any = [];
  
  constructor(private _lightbox: Lightbox) {
    for (let i = 1; i <= 6; i++) {
      const src = 'images/gallery-images/gallery-image-' + i + '.jpg';
      const caption = 'Image ' + i + ' caption';
      const thumb = 'thumbs/gallery-images/gallery-image-' + i + '.jpg';
      // const thumb = ''
      const album = {
         src: src,
         caption: caption,
         thumb: thumb
      };

      this._albums.push(album);
    }
  }

  open(index: number): void {
    // open lightbox
    this._lightbox.open(this._albums, index);
  }

  close(): void {
    // close lightbox programmatically
    this._lightbox.close();
  }
  
}