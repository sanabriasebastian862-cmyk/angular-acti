import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App - Sistema de registro de talleres culturales', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  function setFormInputs(
    compiled: HTMLElement,
    nombre: string,
    cupos: string,
    categoria: string,
  ): void {
    const nombreInput = compiled.querySelector('#nombre') as HTMLInputElement;
    const cuposInput = compiled.querySelector('#cupos') as HTMLInputElement;
    const categoriaSelect = compiled.querySelector('#categoria') as HTMLSelectElement;

    nombreInput.value = nombre;
    nombreInput.dispatchEvent(new Event('input'));

    cuposInput.value = cupos;
    cuposInput.dispatchEvent(new Event('input'));

    categoriaSelect.value = categoria;
    categoriaSelect.dispatchEvent(new Event('change'));
  }

  function submitForm(compiled: HTMLElement): void {
    const form = compiled.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
  }

  it('debe crear la aplicación y mostrar el mensaje de lista vacía inicialmente', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.textContent).toContain('No hay talleres registrados');
  });

  it('debe registrar "Percusión", 30 cupos, Música como "Capacidad alta" y limpiar el formulario', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    setFormInputs(compiled, 'Percusión', '30', 'Música');
    submitForm(compiled);
    await fixture.whenStable();

    expect(compiled.textContent).toContain('Percusión');
    expect(compiled.textContent).toContain('30 cupos');
    expect(compiled.textContent).toContain('Música');
    expect(compiled.textContent).toContain('Capacidad alta');

    expect(fixture.componentInstance.nombre).toBe('');
    expect(fixture.componentInstance.cupos).toBeNull();
    expect(fixture.componentInstance.categoria).toBe('');
  });

  it('debe registrar "Acuarela", 12 cupos, Pintura como "Capacidad reducida"', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    setFormInputs(compiled, 'Acuarela', '12', 'Pintura');
    submitForm(compiled);
    await fixture.whenStable();

    expect(compiled.textContent).toContain('Acuarela');
    expect(compiled.textContent).toContain('12 cupos');
    expect(compiled.textContent).toContain('Pintura');
    expect(compiled.textContent).toContain('Capacidad reducida');
  });

  it('debe mostrar mensaje de error si se intenta registrar sin nombre del taller', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    setFormInputs(compiled, '   ', '20', 'Danza');
    submitForm(compiled);
    await fixture.whenStable();

    expect(fixture.componentInstance.talleres.length).toBe(0);
    expect(compiled.querySelector('.alert-error')?.textContent).toContain(
      'El nombre del taller es obligatorio',
    );
  });

  it('no debe permitir el registro con 0, -4 o 2.5 cupos', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    for (const valorInvalido of ['0', '-4', '2.5']) {
      setFormInputs(compiled, 'Teatro Experimental', valorInvalido, 'Teatro');
      submitForm(compiled);
      await fixture.whenStable();

      expect(fixture.componentInstance.talleres.length).toBe(0);
      expect(compiled.querySelector('.alert-error')?.textContent).toContain(
        'entero mayor que 0',
      );
    }
  });

  it('debe mostrar mensaje de error si se intenta registrar sin seleccionar categoría', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    setFormInputs(compiled, 'Danza Folclórica', '18', '');
    submitForm(compiled);
    await fixture.whenStable();

    expect(fixture.componentInstance.talleres.length).toBe(0);
    expect(compiled.querySelector('.alert-error')?.textContent).toContain(
      'Debe seleccionar una categoría',
    );
  });

  it('debe eliminar solo el registro seleccionado, actualizar los contadores y mostrar lista vacía al eliminar todos', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    setFormInputs(compiled, 'Percusión', '30', 'Música');
    submitForm(compiled);
    await fixture.whenStable();

    setFormInputs(compiled, 'Acuarela', '12', 'Pintura');
    submitForm(compiled);
    await fixture.whenStable();

    expect(fixture.componentInstance.totalTalleres).toBe(2);
    expect(fixture.componentInstance.totalCapacidadAlta).toBe(1);
    expect(fixture.componentInstance.totalCapacidadReducida).toBe(1);

    const botonesEliminar = compiled.querySelectorAll('.btn-eliminar');
    expect(botonesEliminar.length).toBe(2);

    (botonesEliminar[0] as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(compiled.textContent).not.toContain('Percusión');
    expect(compiled.textContent).toContain('Acuarela');
    expect(fixture.componentInstance.totalTalleres).toBe(1);
    expect(fixture.componentInstance.totalCapacidadAlta).toBe(0);
    expect(fixture.componentInstance.totalCapacidadReducida).toBe(1);

    const botonRestante = compiled.querySelector('.btn-eliminar') as HTMLButtonElement;
    botonRestante.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.totalTalleres).toBe(0);
    expect(compiled.textContent).toContain('No hay talleres registrados');
  });
});
