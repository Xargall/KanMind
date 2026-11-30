import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskFormModel } from './task-form-model';

describe('TaskFormModel', () => {
  let component: TaskFormModel;
  let fixture: ComponentFixture<TaskFormModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormModel],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
