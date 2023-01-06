import {ComponentFixture, TestBed} from '@angular/core/testing';

import {BagStringComponent} from './bag-string.component';
import {PokemonTypeService} from "../pokemon-type/pokemon-type.service";
import {Pokedex} from "../pokedex/pokedex";

describe('BagStringComponent', () => {
  let component: BagStringComponent;
  let fixture: ComponentFixture<BagStringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BagStringComponent],
      providers: [PokemonTypeService, Pokedex]
    })
      .compileComponents();

    fixture = TestBed.createComponent(BagStringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return string for charmander defender', () => {

    component.setBattleStringFor('charmander');
    let battleCharmanderString: string = component.battleString || '';

    let moves: string[] = battleCharmanderString.split('&');
    expect(moves.length)
      .withContext("Expected the fast move types and the charged move types to be separated by a '&' symbol")
      .toEqual(2)
    let fastMoves = moves[0];
    let chargedMoves = moves[1];
    expect(fastMoves).toContain("@1water");
    expect(fastMoves).toContain("@1rock");
    expect(fastMoves).toContain("@1ground");
    expect(fastMoves.split(",").length)
      .withContext("Expected the moves to be split by commas")
      .toEqual(3);
    expect(chargedMoves).toContain("@2water");
    expect(chargedMoves).toContain("@2rock");
    expect(chargedMoves).toContain("@2ground");
    expect(chargedMoves).toContain("@3water");
    expect(chargedMoves).toContain("@3rock");
    expect(chargedMoves).toContain("@3ground");
    expect(chargedMoves.split(",").length)
      .withContext("Expected the moves to be split by commas").toEqual(6);
  });

  it('should return string for bulbasaur  defender', () => {
    component.setBattleStringFor('bulbasaur')
    expect(component.battleString).toEqual('fail');
  });
});
