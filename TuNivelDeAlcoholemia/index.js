function devolver(event){
	event.preventDefault();
	const form=event.target;
	let cantidad=[];
	let grado=[]
	console.log(form.vasos)
	if (!form.grado.children) for (let i = 0; i < form.grado.length; i++) {
		cantidad.push(form.cantidad[i].value*form.vasos[i].value);
		grado.push(bebidas_permitidas[form.grado.value].alcohol);
	}
	else{
		cantidad.push(form.cantidad.value*form.vasos.value);
		grado.push(bebidas_permitidas[form.grado.value].alcohol);
	}
	const alcohol={"cantidad": cantidad, "grado": grado};
	const persona={"peso":form.peso.value, "sexo":form.sexo.value, "altura":form.altura.value}
	//imprimir
	const a=calcular_alcoholemia(alcohol,persona);
	console.log("alcoholemia: "+a);
	document.getElementById("num_alcoholemia").innerText="alcoholemia: "+a;
	if(document.getElementById('btn_siguiente') == null){
		//btn_siguiente.onclick;
		let btn_siguiente=document.createElement("input");
		btn_siguiente.type="button"
		btn_siguiente.innerText="siguiente";
		btn_siguiente.id="btn_siguiente"
		btn_siguiente.setAttribute("onclick","window.location.href = './resultados.html?alcohol="+a+"'")
		document.getElementById('form').children[0].appendChild(btn_siguiente);
		console.log(document.getElementById('form'))
	}
	
	
}

function calcular_alcoholemia(alcohol,persona){
	const {cantidad, grado}=alcohol;
	const {peso, sexo, altura}=persona;
	//calcular total de etanol en bebidas
	let g_etanol=0;
	for (let i = 0; i < cantidad.length; i++) {
		g_etanol+=cantidad[i]*grado[i];
	}
	g_etanol*=0.00789;
	//calcular los litros de sangre
	bmi=10000*peso/altura**2
	contextura=bmi/6-4;
	const R={"M":.75,"F":.67,"N":(.75+.67)/2}[sexo]+contextura*0.09;
	const l_sangre=R*peso;
	return g_etanol/l_sangre;
}

const bebidas_permitidas=[
		{"nombre":"Cerveza","alcohol":4.5, "vasos":{"pinta":473, "ml":1}},
		{"nombre":"Vino Blanco","alcohol":10.5, "vasos":{"botella":1500, "copa":200, "ml":1}},
		{"nombre":"Jugo de Naranja","alcohol":0.86, "vasos":{"botella":1500, "cepita":200, "ml":1}},
];

function agregar_bebida(){
	let bebida_nombre=document.createElement("select");
	bebida_nombre.name="grado";
	bebida_nombre.id="bebida"+btn_id;
	bebida_nombre.setAttribute("onchange","updateVasos("+btn_id+")")
	let bebida_vaso=document.createElement("select");
	bebida_vaso.name="cantidad";
	let vasos=document.createElement("input");
	vasos.name="vasos";
	for (let i = 0; i < bebidas_permitidas.length; i++) {
		//nombres
		let option=document.createElement("option");
		option.innerText=bebidas_permitidas[i].nombre;
		option.value=i//bebidas_permitidas[i].alcohol;
		bebida_nombre.appendChild(option);
	}
	//porciones
	for(j in bebidas_permitidas[0].vasos){
		option=document.createElement("option");
		option.value=bebidas_permitidas[0].vasos[j];
		option.innerText=j;
		bebida_vaso.appendChild(option);
	}
	let x=document.createElement("button");
	x.type="button";
	x.id="btn"+btn_id;
	x.innerText="x"
	x.setAttribute("onclick", "eliminar_bebida("+btn_id+")");
	let div=document.createElement("div")
	div.appendChild(bebida_nombre)
	div.appendChild(bebida_vaso)
	div.appendChild(vasos)
	div.appendChild(x)
	div.appendChild(document.createElement("br"));
	document.getElementById('bebidas').appendChild(div)
	btn_id++;
}

function updateVasos(n){
	let t=document.getElementById("bebida"+n).parentElement.getElementsByTagName("select")[1]
	while(t.lastChild) t.removeChild(t.lastChild);
	let bebida_vaso=document.getElementById("bebida"+n).parentElement.children[1];
	let k=document.getElementById("bebida"+n).value;
	for(j in bebidas_permitidas[k].vasos){
		option=document.createElement("option");
		option.value=bebidas_permitidas[k].vasos[j];
		option.innerText=j;
		bebida_vaso.appendChild(option);
	}
}

function eliminar_bebida(x){
	document.getElementById("btn"+x).parentElement.remove()
}
var btn_id=0;
var bebida_id=0;