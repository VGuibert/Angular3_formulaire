import { Component, signal } from '@angular/core';
import {
  form,
  FormField,
  required,
  email,
  min,
  minLength,
  validate,
  submit,
} from '@angular/forms/signals';

interface inscriptionData {
  nom: string;
  prenom : string;
  age: number;
  email: string;
  password: string;
}

@Component({
  selector: 'app-basic-form',
  imports: [FormField],
  templateUrl: './basic-form.html',
  styleUrl: './basic-form.css',
})
export class BasicForm{

  incriptionform = signal<inscriptionData>({
      nom: '',
      prenom : '',
      age: 0,
      email: '',
      password: ''

  });
  registerForm = form(this.incriptionform, (schemaPath) => {
    required(schemaPath.prenom, { message: 'Le prénom est obligatoire' });
    required(schemaPath.nom, { message: 'Le nom est obligatoire' });

    required(schemaPath.age, { message: "L'âge est obligatoire" });
    min(schemaPath.age, 18, { message: 'Vous devez avoir au moins 18 ans pour vous inscrire' });

    required(schemaPath.email, { message: "L'email est obligatoire" });
    email(schemaPath.email, { message: 'Adresse email invalide' });

    required(schemaPath.password, { message: 'Le mot de passe est obligatoire' });
    minLength(schemaPath.password, 8, {
      message: 'Le mot de passe doit contenir au moins 8 caractères',
    });
  });

  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.registerForm, {
      action: async () => {
        console.log('Donnée quand envoyé :', this.incriptionform());
      },
    });
  }
  }

