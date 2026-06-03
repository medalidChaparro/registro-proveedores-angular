import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

interface Proveedor {
  empresa: string;
  contacto: string;
  telefono: string;
  correo: string;
}

@Component({
  standalone: false,
  selector: 'app-proveedores',
  templateUrl: './proveedores.component.html',
  styleUrls: ['./proveedores.component.css']
})
export class ProveedoresComponent {
  proveedorForm: FormGroup;
  proveedores: Proveedor[] = [];
  editando = false;
  indiceEditar: number | null = null;

  constructor(private fb: FormBuilder) {
    this.proveedorForm = this.fb.group({
      empresa: ['', [Validators.required, Validators.minLength(3)]],
      contacto: ['', [Validators.required, Validators.minLength(3)]],
      telefono: ['', [Validators.required, this.nueveDigitosValidator()]],
      correo: ['', [Validators.required, Validators.email]]
    });
  }

  guardarProveedor(): void {
    if (this.proveedorForm.invalid) {
      this.proveedorForm.markAllAsTouched();
      return;
    }

    const proveedor: Proveedor = this.proveedorForm.value;

    if (this.editando && this.indiceEditar !== null) {
      this.proveedores[this.indiceEditar] = proveedor;
      this.editando = false;
      this.indiceEditar = null;
    } else {
      this.proveedores.push(proveedor);
    }

    this.proveedorForm.reset();
  }

  editarProveedor(index: number): void {
    const proveedor = this.proveedores[index];
    this.editando = true;
    this.indiceEditar = index;
    this.proveedorForm.patchValue(proveedor);
  }

  eliminarProveedor(index: number): void {
    this.proveedores.splice(index, 1);
    if (this.indiceEditar === index) {
      this.proveedorForm.reset();
      this.editando = false;
      this.indiceEditar = null;
    }
  }

  get empresa() {
    return this.proveedorForm.get('empresa');
  }

  get contacto() {
    return this.proveedorForm.get('contacto');
  }

  get telefono() {
    return this.proveedorForm.get('telefono');
  }

  get correo() {
    return this.proveedorForm.get('correo');
  }

  private nueveDigitosValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      const soloDigitos = /^[0-9]{9}$/.test(value);
      return soloDigitos ? null : { nueveDigitos: true };
    };
  }
}
