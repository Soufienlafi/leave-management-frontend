import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const user = this.authService.getCurrentUser();

    if (!user) {
      this.router.navigate(['/login']);
      return false;
    }

    // Restrict access to employee profile if the id in the URL doesn't match the logged-in user
    if (route.routeConfig?.path?.startsWith('employee-profile')) {
      const routeEmployeeId = route.params['id'];  // Get the id parameter from the route
      if (routeEmployeeId && routeEmployeeId !== user.id.toString()) {
        this.router.navigate(['/employee-profile', user.id]);
        return false;
      }
    }

    // Handle other routes, such as admin checks
    const isAdminRoute = route.routeConfig?.path === 'manage-leaves';
    const isLeavesRoute = route.routeConfig?.path === 'leaves';

    if (isAdminRoute && !user.isAdmin) {
      this.router.navigate(['/employee-profile', user.id]);
      return false;
    }

    if (isLeavesRoute && user.isEmployee) {
      this.router.navigate(['/employee-profile', user.id]);
      return false;
    }

    return true;
  }
}
