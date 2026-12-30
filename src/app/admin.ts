import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  template: '<h2>Admin Page</h2><p>Only admin can see this page.</p>'
})
export class Admin {}