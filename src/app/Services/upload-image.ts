import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UploadImage {

   private apiUrl = "http://localhost:16853/api/Images";

  constructor(private http: HttpClient) { }

 
  uploadImage(file: File): Observable<{ fileUrl: string }> {
    const formData = new FormData();
    formData.append('File', file);

    return this.http.post<{ fileUrl: string }>(`${this.apiUrl}/upload`, formData);
  }

 
  getImageUrl(fileName: string): string {
    return `${this.apiUrl}/${fileName}`;
  }
}
  

