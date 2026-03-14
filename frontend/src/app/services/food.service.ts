import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Food {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isAvailable: boolean;
}

@Injectable({ providedIn: 'root' })
export class FoodService {
  private apiUrl = 'http://localhost:5000/api/foods';

  constructor(private http: HttpClient) {}

  getAllFoods(category?: string, search?: string): Observable<any> {
    let params = new HttpParams();
    if (category) params = params.set('category', category);
    if (search) params = params.set('search', search);
    return this.http.get<any>(this.apiUrl, { params });
  }

  getFoodById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  addFood(foodData: Partial<Food>): Observable<any> {
    return this.http.post<any>(this.apiUrl, foodData);
  }

  updateFood(id: string, foodData: Partial<Food>): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, foodData);
  }

  deleteFood(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
