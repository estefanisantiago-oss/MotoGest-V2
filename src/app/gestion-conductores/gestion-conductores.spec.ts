import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GestionConductores } from './gestion-conductores';

describe('GestionConductores', () => {
  let component: GestionConductores;
  let fixture: ComponentFixture<GestionConductores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionConductores]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GestionConductores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
