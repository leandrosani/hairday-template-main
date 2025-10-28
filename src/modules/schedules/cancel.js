import { schedulesDay } from "./load.js"
import { scheduleCancel } from "../../services/schedule-cancel.js"


const periods = document.querySelectorAll(".period")

//Gera evento click para cada lista
periods.forEach((period) => {
  period.addEventListener("click", async (event)=>{
    if(event.target.classList.contains("cancel-icon")){
      // Obter a li pai do elemento clicado
      const item = event.target.closest("li")
      const { id } = item.dataset
      
      
      if(id){
        const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")
        if(isConfirm){
          await scheduleCancel({id})

          schedulesDay()
        }
      }
    }
  })
})