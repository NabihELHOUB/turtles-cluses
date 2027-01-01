/* La carte de Turtles, recopiée de son post « Nouvelle carte » du 15/08/2026. Rien d'inventé. prix = [33 cm, 40 cm] ou un seul prix. */
window.CARTE = {
  pizzas: { nom: 'Pizzas', note: '33 cm / 40 cm', l: [
    ['Fromage', 'Emmental, mozza, olives', [9.5, 11.5]],
    ['Anchois', 'Anchois, emmental, mozza, olives', [9.5, 11.5]],
    ['Jambon fromage', 'Jambon, emmental, mozza, olives', [12.5, 14.5]],
    ['Royal', 'Jambon, champignons, emmental, mozza, roquette, olives', [13.5, 15.5]],
    ['Savoyarde', 'Lardons, oignons, pommes de terre, fleur des Alpes, emmental, mozza, olives', [13.5, 15.5]],
    ['Carbonara', 'Lardons, oignons, œuf, parmesan, emmental, mozza, olives', [13.5, 15.5]],
    ['Indienne', 'Poulet, poivrons, oignons, curry, mozza, emmental, olives', [13.5, 15.5]],
    ['Anatolie', 'Sauce fromagère, kebab, tomates, oignons, emmental, mozza, olives', [13.5, 15.5]],
    ['Fermière', 'Roquefort, chèvre, fleur des Alpes, emmental, mozza, olives', [13.5, 15.5]],
    ['Océane', 'Saumon, roquette, emmental, mozza, olives', [13.5, 15.5]],
    ['Végétarienne', '', [13.5, 15.5]],
    ['Mexicaine', 'Merguez, oignons, poivrons, maïs, paprika, tabasco, cheddar, emmental, mozza, olives', [14.5, 16.5]],
    ['Portugaise', 'Chorizo, poulet, paprika, poivrons, ail, persil, emmental, mozza, olives', [14.5, 16.5]],
    ['Corsica', 'Figatelli, chèvre, jambon cru, mozza, emmental, olives', [14.5, 16.5]],
    ['Arménienne', 'Viande hachée, poivrons, oignons, emmental, mozza, olives', [14.5, 16.5]],
    ['Mont Blanc', 'Raclette, saucisse diot, pommes de terre, emmental, mozza, olives', [17.5, 19.5]],
    ['Divina', 'Pesto, chèvre, tomate, crème balsamique, roquette, olives', [17.5, 19.5]],
    ['Truffe', 'Crème truffe, champignons, jambon cru, œuf, roquette, emmental, mozza, olives', [18.5, 20.5]]] },
  snacks: { nom: 'Snacks', note: 'Sur place ou à emporter', l: [
    ['Bruschetta Savoyarde', 'Crème fraîche, fleur des Alpes, lardons, oignons, emmental, mozza, roquette, balsamique', 10],
    ['Bruschetta Turtles', 'Pesto, tomates cerise, chèvre, roquette, emmental, mozza', 10],
    ['Bruschetta Forestière', 'Sauce tomate, jambon, champignons, emmental, mozza, roquette, balsamique', 10],
    ['Burger', 'Poulet ou bœuf', 8], ['Panini', 'Chèvre miel · jambon, mozza, tomate, pesto · jambon cru, fleur des Alpes · poulet, tomate, mozza', 6],
    ['Hot dog', '', 6], ['Croque', 'Poulet ou jambon', 5.5], ['Wrap', 'Saumon ou poulet', 5.5],
    ['Pasta box', 'Bolognaise, carbonara ou saumon', 9], ['Frites', 'Cheddar + 0,80 € · oignons frits + 1,50 € · bacon + 1,90 €', 2]] },
  matin: { nom: 'Petit-déj', note: 'Le matin', l: [
    ['Formule Malin', 'Café, croissant ou pain au chocolat, jus d’orange frais', 5], ['Good Morning', 'Saucisses, haricots, tomates, œuf, champignons, bacon', 9.5],
    ['Avocado toast', 'Avocat, tomate, roquette, saumon ou œuf', 9.5], ['Pancake', 'Caramel ou sirop d’érable', 8]] },
  sucre: { nom: 'Sucré', note: 'Gaufre : + 1 €', l: [
    ['Crêpe nature', '', 3.5], ['Crêpe confiture ou sucre', '', 4], ['Crêpe Nutella', '', 4.5], ['Crêpe banane Nutella', '', 5.5],
    ['Moelleux chocolat', '', 4], ['Île flottante', '', 4], ['Tiramisu', '', 4], ['Salade de fruits', '', 4], ['Dessert du moment', '', 4],
    ['Glace italienne', 'Cornet ou petit pot. Chocolat ou vanille', 3.5], ['Pot, nappage et topping', '', 4.5]] },
};
window.VEDETTES = [
  { id: 'mont-blanc', nom: 'Mont Blanc', titre: 'Mont Blanc', clair: false }, { id: 'truffe', nom: 'Truffe', titre: 'Truffe' },
  { id: 'mexicaine', nom: 'Mexicaine', titre: 'Mexicaine' }, { id: 'oceane', nom: 'Océane', titre: 'Océane' },
  { id: 'crousty', nom: null, titre: 'Crousty', texte: 'La pizza du moment : poulet croustillant, sauces et fromage fondu.' }];
window.FORMULES = [['burger', 'Burger, frites et boisson', 10.5], ['pasta', 'Pasta crousty et boisson', 9.5], ['panini', 'Panini et boisson', 7], ['hotdog', 'Hot dog et boisson', 6.5], ['kids', 'Kids box : tenders, frites et boisson', 6]];
window.FORMULES_PLUS = [['Pasta box et boisson', 9.5], ['Box Turtles et boisson', 8.5], ['Croque et boisson', 6.5]];
/* Soirées annoncées sur Instagram. Une date passée disparaît toute seule. */
window.SOIREES = [{ jour: '2027-01-01', quoi: 'Karaoké', heure: '19 h' }, { jour: '2027-01-02', quoi: 'Karaoké', heure: '19 h' }];
/* Horaires : à demander à la boutique (ses publications se contredisent). Exemple : ['Lundi', '8 h à 22 h']. Vide = on invite à appeler. */
window.HORAIRES = [];
