
        class Tareas {
            constructor(tarea) {
                this.id=Date.now();
                this.tarea=tarea;
                this.estado=false;    
            }
        }

        class GestorTareas {
            constructor() {
                this.arrayTareas=JSON.parse(localStorage.getItem("misTareas")) || [];
            }

            modificarEstado(objetoTarea){
                objetoTarea.estado = !objetoTarea.estado;
                localStorage.setItem("misTareas", JSON.stringify(this.arrayTareas));
            }

            agregarTarea(objetoTarea){
            this.arrayTareas.push(objetoTarea);
            localStorage.setItem("misTareas", JSON.stringify(this.arrayTareas));
            };

            borrarTareas(){
                this.arrayTareas=[];
                localStorage.setItem("misTareas", JSON.stringify(this.arrayTareas));
                mostrarLista.innerHTML="";
            };

            tareaRepetida(objetoTarea){
               return this.arrayTareas.some(t=>t.tarea===objetoTarea.tarea);         
            };

            crearTareas(elementoTarea) {

                    const elementoLista = document.createElement("li");
                    const textoTarea = document.createElement("p");
                    const inputModificar = document.createElement("input");
                    inputModificar.type="text";
                    inputModificar.id= `${elementoTarea.id}`;

                    const btnEliminar = document.createElement("button");
                    btnEliminar.textContent="Elminar";
                    btnEliminar.style.margin="5px";
                    btnEliminar.style.cursor="pointer";

                    const btnModificar = document.createElement("button");
                    btnModificar.textContent="Modificar";
                    btnModificar.style.margin="5px";
                    

                    inputModificar.classList.add("none");
                    inputModificar.classList.add("inputModificar");
                    textoTarea.classList.add("spanTexto");
                    
                    textoTarea.textContent=elementoTarea.tarea;
                    elementoLista.appendChild(inputModificar);
                    elementoLista.appendChild(textoTarea);
                    mostrarLista.prepend(elementoLista);


                    const checkbox = document.createElement("input");
                    checkbox.type = "checkbox";
                    checkbox.style.cursor="pointer";
                    elementoLista.prepend(checkbox);
                    
                    checkbox.addEventListener("change", () => {
                    this.modificarEstado(elementoTarea);
                    textoTarea.style.textDecoration = checkbox.checked ? "line-through" : "none";
                    btnModificar.disabled = checkbox.checked;
                    btnModificar.disabled?btnModificar.style.cursor = 'not-allowed':btnModificar.style.cursor = 'pointer';
                    btnModificar.disabled?btnModificar.style.opacity="0.5":btnModificar.style.opacity="1";
                    });
                    
                    textoTarea.style.textDecoration = elementoTarea.estado ? "line-through" : "none";
                    elementoTarea.estado?checkbox.checked=true:checkbox.checked=false;
                    elementoTarea.estado?btnModificar.style.opacity="0.5":btnModificar.style.opacity="1";

                    
                    elementoLista.appendChild(btnEliminar);

                    btnEliminar.addEventListener("click",()=>{
                        elementoLista.remove();
                        this.arrayTareas=this.arrayTareas.filter(t=>t.id!=elementoTarea.id);
                        localStorage.setItem("misTareas", JSON.stringify(this.arrayTareas));
                    });

                    
                    elementoLista.appendChild(btnModificar);

                    btnModificar.addEventListener("click", ()=>{
                        
                        if (btnModificar.textContent==="Modificar") {
                            inputModificar.value=textoTarea.textContent;
                            inputModificar.classList.remove("none");
                            textoTarea.classList.add("none");
                            btnModificar.textContent="Editar";
                            btnModificar.style.backgroundColor="black"
                        }else{
                            let valorModificadoInput=inputModificar.value.trim();
                            if (!valorModificadoInput) {
                                return alert("Escribe una tarea modificada para agregar");
                            }

                            let patron=/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
            
                            if (!patron.test(valorModificadoInput)) {
                                return alert("Escribe solo texto");
                            }
                            
                            elementoTarea.tarea=valorModificadoInput;
                            textoTarea.textContent=elementoTarea.tarea;
                            localStorage.setItem("misTareas", JSON.stringify(this.arrayTareas));
                            inputModificar.classList.add("none");
                            textoTarea.classList.remove("none");
                            btnModificar.textContent="Modificar";
                            btnModificar.style.backgroundColor="rgb(240, 53, 53)";
                        }
                        
                    });

                     btnModificar.disabled = elementoTarea.estado;
                     textoTarea.style.textDecoration = elementoTarea.estado ? "line-through" : "none";
                     btnModificar.disabled?btnModificar.style.cursor = 'not-allowed':btnModificar.style.cursor = 'pointer';
                }
        }

        const gestor = new GestorTareas();

        
        const btnAgregar = document.querySelector("#agregar");
        const tarea = document.querySelector("#tarea");
        const mostrarLista = document.querySelector("#lista");
        const borrarTodo = document.querySelector("#borrarTodo");

        borrarTodo.addEventListener("click",()=>{
             gestor.borrarTareas();
            });

        btnAgregar.addEventListener("click",()=>{
            const textoTarea = tarea.value.trim().charAt(0).toUpperCase() + tarea.value.slice(1);

            if (!textoTarea) {
                return alert("Escribe una tarea para agregar");
            }
           
            let patron=/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
            
            if (!patron.test(textoTarea)) {
                return alert("Escribe solo texto");
            }

            const tarea1 = new Tareas(textoTarea);
            
           if (gestor.tareaRepetida(tarea1)) {
            tarea.value="";
            return alert("Tarea repetida");
           }
            gestor.agregarTarea(tarea1);
            tarea.value="";
            
            mostrarLista.innerHTML="";

            gestor.arrayTareas.forEach(element => {
                gestor.crearTareas(element)
            });
            
            });

             gestor.arrayTareas.forEach(element => {
               
                gestor.crearTareas(element)
            });



            

           