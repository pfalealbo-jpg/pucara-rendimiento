/* Semanas de entrenamiento: planilla ORGANIZACIÓN SEMANAL. Lo usan la web y la app.
   Fondo celeste en la planilla = se entrena junto en el club; fondo normal = individual, por su cuenta.
   SEMANAS guarda todas las semanas (para ver las anteriores); SEMANA es la actual (la última). */
window.SEMANAS=[
 {lunes:'2026-12-14',gymHora:'18:30',gymClub:[1,4],campo:[
  {d:1,h:'19:30',t:'Resistencia: HIIT',o:'Intervalos de alta intensidad',parts:[]},
  {d:3,h:'18:30',t:'Velocidad: ACC+ ACC− COD',o:'Aceleración, desaceleración y cambio de dirección',parts:[]},
  {d:3,h:'18:50',t:'Resistencia: Fartlek',o:'Carrera continua con cambios de ritmo',parts:[]}
 ]},
 {lunes:'2026-12-21',gymHora:'18:30',gymClub:[1],campo:[
  {d:1,h:'19:30',t:'Resistencia: Fraccionado',o:'Repeticiones de carrera con pausa',parts:[]},
  {d:3,h:'Individual',t:'Velocidad: ACC+ ACC− COD',o:'Aceleración, desaceleración y cambio de dirección',parts:[]},
  {d:3,h:'Individual',t:'Resistencia: Fartlek',o:'Carrera continua con cambios de ritmo',parts:[]}
 ]},
 {lunes:'2026-12-28',gymHora:'18:30',gymClub:[],campo:[
  {d:1,h:'Individual',t:'Resistencia: RSA',o:'Sprints repetidos (Repeated Sprint Ability)',parts:[]},
  {d:3,h:'Individual',t:'Velocidad: ACC+ ACC− COD',o:'Aceleración, desaceleración y cambio de dirección',parts:[]},
  {d:3,h:'Individual',t:'Resistencia: Fartlek',o:'Carrera continua con cambios de ritmo',parts:[]}
 ]}
];
window.SEMANA=window.SEMANAS[window.SEMANAS.length-1];
