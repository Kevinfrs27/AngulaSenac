import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponenteAula31 } from './componente-aula3-1';

describe('ComponenteAula31', () => {
  let component: ComponenteAula31;
  let fixture: ComponentFixture<ComponenteAula31>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteAula31]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponenteAula31);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
