/*import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.error = null;

    const { username, password } = this.loginForm.value;

    this.authService.login(username, password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
    error: (err) => {
  this.loading = false;
  console.error('Login error:', err);
  this.error = err.error || 'Invalid username or password';
}

    });
  }
}
*/
/*
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/AuthenticationService';
@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css'
})
export class LoginFormComponent {
  errorMessage: string = '';
  loginForm: FormGroup;
  constructor(
    private authService: AuthenticationService,
    private router: Router
  ) {
    this.loginForm = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', Validators.required)
    });
  }
  login(username: string, password: string) {
    this.authService.login(username, password)
      .subscribe({
        next: () => {
           this.errorMessage='';
          this.router.navigate(['/dashboard']);
        },
        error: () => {
;          this.errorMessage = 'Invalid username or password';
        }
      });
  }
  onSubmit() {
    if (this.loginForm.valid) {
      let user = this.loginForm.value;
      console.log(this.loginForm.value);
      this.login(user.username, user.password);
    }
  }
}
*//*
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';
loginForm: any;
loading: any;

  constructor(private authService: AuthService, private router: Router) {}

  onUsernameInput(event: Event) {
    this.username = (event.target as HTMLInputElement).value;
  }

  onPasswordInput(event: Event) {
    this.password = (event.target as HTMLInputElement).value;
  }



  onLogin() {
    if (this.authService.login(this.username, this.password)) {
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = 'Invalid credentials';
    }
  }
}*/
// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../auth/auth.service';
// @Component({
//   selector: 'app-login-form',
//   standalone: true,
//   imports: [ReactiveFormsModule, CommonModule],
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {
//   errorMessage: string = '';
//   loginForm: FormGroup;
//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {
//     this.loginForm = new FormGroup({
//       username: new FormControl('', [Validators.required]),
//       password: new FormControl('', Validators.required)
//     });
//   }

//   login(username: string, password: string) {
//     this.authService.login(username, password)
//       .subscribe({
//         next: () => {
//             this.errorMessage='';
//           this.router.navigate(['/dashboard']);
//         },
//         error: () => {
//           this.errorMessage = 'Invalid username or password';
//         }
//       });
//   }
//   // onSubmit() {
//   //   if (this.loginForm.valid) {
//   //     let user = this.loginForm.value;
//   //     console.log(this.loginForm.value);
//   //     this.login(user.username, user.password);
//   //   }
//   // }

//   onSubmit(event: Event) {
//   event.preventDefault(); // Prevent native form submission

//   if (this.loginForm.valid) {
//     let user = this.loginForm.value;
//     console.log(this.loginForm.value);
//     this.login(user.username, user.password);
//   }
// }
// }



import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  errorMessage: string = '';
  loginForm: FormGroup;
  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', Validators.required)
    });
  }
  login(username: string, password: string) {
    this.authService.login(username, password)
      .subscribe({
        next: () => {
          this.errorMessage = '';
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.errorMessage = 'Invalid username or password';
        }
      });
  }
  onSubmit() {
    if (this.loginForm.valid) {
      let user = this.loginForm.value;
      console.log(this.loginForm.value);
      this.login(user.username, user.password);
    }
  }
}
