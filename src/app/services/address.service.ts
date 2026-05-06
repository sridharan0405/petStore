import { Injectable } from '@angular/core';
import addressData from '../data/address.json';

// Define an interface for better type safety
export interface Address {
  firstName: string;
  lastName: string;
  email: string;      
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

@Injectable({
  providedIn: 'root'
})
export class AddressService {
  // Initialize internal state with the static JSON data
  private billing: Address = { ...addressData.billingAddress };
  private shipping: Address = { ...addressData.shippingAddress };



  /**
   * Retrieves the current billing address object.
   */
  getBilling(): Address {
    return { ...this.billing }; // Return a copy to prevent accidental direct mutation
  }

  /**
   * Retrieves the current shipping address object.
   */
  getShipping(): Address {
    return { ...this.shipping }; // Return a copy
  }

  /**
   * Merges new form data into the existing billing address state.
   */
  updateBilling(newData: Partial<Address>): void {
    this.billing = { ...this.billing, ...newData };
  }

  /**
   * Merges new form data into the existing shipping address state.
   */
  updateShipping(newData: Partial<Address>): void {
    this.shipping = { ...this.shipping, ...newData };
  }

  // Add these for your OrderSummaryComponent
  getFullName(): string {
    return `${this.billing.firstName} ${this.billing.lastName}`;
  }

  getEmail(): string {
    return this.billing.email;
  }


}