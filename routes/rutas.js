import { Router } from "express";
const router = Router();
var artistas=["Bethoven","Van Gogh","Mozart","Picasso"]

router.get("/", function (req, res) {
  res.render("home",{artistas}); // va a buscar views/home.ejs
});

router.get("/info/:c", function (req, res) {
  var c = req.params.c
  console.log(c)
  res.render("info",{c});
});

router.get("/contact", function(req,res){
	res.render("contact");
});
router.post("/contactanos", function(req,res){
  var nombre= req.body.nombre
  var edad=req.body.edad
  console.log("Nombre: "+nombre+"Edad: "+edad)
  res.render("respuesta", {nombre,edad})
});

export default router;

