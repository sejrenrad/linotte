// Les trois adversaires. Ils jouent avec les mêmes informations que toi ; seule leur attention varie.
export const ROBOTS={
 pierrot:{id:'pierrot',nom:'Pierrot',qui:'le moineau',sprite:'moineau',force:0,tete:[14,29,235],
  debut:['Oh, on joue ? J’ai peut-être oublié les règles.','Je viens de prendre un bain de poussière, je suis prêt !','D’accord, mais après on partage les miettes.'],
  joue:['Hmm… par là ?','Attends, j’ai vu passer un moucheron.','Je le sens bien, celui-là.','Pile ou plume…'],
  gagne:['Ça alors, j’ai réussi !','Tu as vu ? Tu as vu ?','C’était un coup de chance, chut.'], aussi:['Moi aussi, je l’ai !','Pareil que toi !'], rate:['Ah. Non. Tant pis !','Oups, je me suis emmêlé les plumes.','J’y étais presque. Enfin, je crois.'],
  bravo:['Oh, bien vu !','Comment tu fais ?','Joli, ça !'], victoire:['J’ai gagné ? Il faut que je le raconte à toute la haie !','Incroyable. On recommence avant que ma chance tourne ?'], defaite:['Bien joué ! Je n’ai pas tout suivi, mais c’était chouette.','Tu m’as eu. Une miette pour se consoler ?'], nul:['Ex æquo ! On partage la miette.']},
 margot:{id:'margot',nom:'Margot',qui:'la pie',sprite:'pie',force:1,tete:[16,17,250],
  debut:['Je te préviens, j’ai l’œil.','Parfait, je m’ennuyais sur ma branche.','Que la partie soit belle !'],
  joue:['Voyons voir…','Celui-ci brille un peu plus que les autres.','Laisse-moi pencher la tête.','J’ai une petite idée.'],
  gagne:['Et voilà !','Voilà qui est fait.','Ça, je l’avais repéré.'], aussi:['Moi aussi, je l’ai.','Nous voilà d’accord.'], rate:['Tiens, j’aurais juré…','Zut, un reflet.','Bon. Je n’ai rien dit.'],
  bravo:['Pas mal du tout !','Bien joué, vraiment.','Bien vu.'], victoire:['Une de plus pour ma collection. Tu m’as fait travailler !','Belle partie, j’ai adoré.'], defaite:['Tu m’as battue, et proprement. Bravo.','Bon, je retourne m’entraîner sur mon poteau.'], nul:['Égalité. Nous voilà deux à avoir l’œil.']},
 corbeau:{id:'corbeau',nom:'Maître Corbeau',court:'Corbeau',qui:'le grand corbeau',sprite:'corbeau',force:2,tete:[17,14,250],
  debut:['Bonjour. Prenons notre temps.','Installe-toi, la branche est solide.','J’ai posé mon fromage, je suis tout à toi.'],
  joue:['Réfléchissons.','Il y a là quelque chose d’intéressant.','Hum.','Une chose après l’autre.'],
  gagne:['Comme prévu.','Cela tombait sous le sens.','Voilà.'], aussi:['Moi aussi.','Nous sommes d’accord.'], rate:['On apprend à tout âge.','Je m’incline devant les faits.','Intéressante erreur.'],
  bravo:['Remarquable.','Je n’aurais pas fait mieux.','Voilà qui est pensé.'], victoire:['Belle partie. Tu progresses, je le vois bien.','J’ai de l’âge et un peu d’avance, voilà tout.'], defaite:['Tu m’as surpassé. Cette leçon vaut bien un fromage.','Chapeau bas. Je m’en souviendrai longtemps.'], nul:['Match nul. L’équilibre a son charme.']}
};
export const LISTE_ROBOTS=Object.values(ROBOTS);
