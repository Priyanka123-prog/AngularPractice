import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Apipractice } from './apipractice';

describe('Apipractice', () => {
  let component: Apipractice;
  let fixture: ComponentFixture<Apipractice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Apipractice],
    }).compileComponents();

    fixture = TestBed.createComponent(Apipractice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
