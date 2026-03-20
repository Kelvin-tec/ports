 let menutgl = document.getElementById('menutgl');
        menutgl.style.maxHeight = "0px";

        function navtougle(){
          if(menutgl.style.maxHeight == "0px"){
             menutgl.style.maxHeight = "60vh";
          }else{
             menutgl.style.maxHeight = "0px";
          }
        }
        function navtougl(){
            if(menutgl.style.maxHeight == "60vh"){
             menutgl.style.maxHeight = "0px";
            }else{
             menutgl.style.maxHeight = "60vh";
          }
        }
