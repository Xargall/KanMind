import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BoardSettingsModal } from './board-settings-modal';

describe('BoardSettingsModal', () => {
  let component: BoardSettingsModal;
  let fixture: ComponentFixture<BoardSettingsModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardSettingsModal],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardSettingsModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
