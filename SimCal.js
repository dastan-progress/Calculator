var button = document.getElementsByTagName("button");

		for(var i = 0; i < button.length; i++){
			button[i].onclick = getButtonValue;
		}
		function getButtonValue(eventObj){
			var button = eventObj.target.innerHTML;
			if(button === "="){
				main();
			}else{
				writeToInput.call(eventObj.target);
			}
		}

		function writeToInput(){
			document.querySelector("input").value += this.innerHTML;
		}

		function main(){
			var inputUser = document.querySelector("input").value;
			checkData(inputUser);
			console.log("before: ");
			displayMessage(inputUser);
			console.log("----------------------------");
			parse(opersList);
			console.log("----------------------------");
			console.log("after: ");
			displayMessage(inputUser);
			// clearInput();
			document.querySelector("input").value = getNumList();
			clearArray();
		}

		function isEmpty(inputUser){
			if(inputUser == ""){
				return true;
			}
			return false;
		}

		function validateInput(inputUser){
			if(isEmpty(inputUser)){
				alert("empty");
				return false;
			}
			return true;
		}

		

		var numsList = [];
		var opersList = [];

		function getNumList(){
			return numsList[0];
		}
		
		function traccing(inputUser){
			if(!isNaN(inputUser[0])){
				addToArrays(inputUser);
			}else{
				alert("False");
			}
			
		}

		function checkData(inputUser){
			if(validateInput(inputUser)){
				traccing(inputUser);
			}else{
				alert("Not valuedated!");
			}
		}

		function addToArrays(inputUser){
			unionNumbers(inputUser);
			unionOpers(inputUser);
		}

		//**************************************************

		function unionNumbers(unionInputNums){
			var temp = "";
			for(var i = 0; i < unionInputNums.length; i++){
				if(!isNaN(unionInputNums[i]) || unionInputNums[i] == "."){
					temp += unionInputNums[i];
					if((i+1) == unionInputNums.length){
						numsList.push(parseFloat(temp));
					}
				}else{
					numsList.push(parseFloat(temp));
					temp = "";
				}
			}
		}

		function unionOpers(unionInputOpers){
			for(var i = 0; i < unionInputOpers.length; i++){
				if(isNaN(unionInputOpers[i])){
					opersList.push(unionInputOpers[i]);
				}
			}
		}

		function getPositionOpers(oper){
			var index = opersList.indexOf(oper);

			if(index != -1){
				return index;
			}
			return -1;
		}

		function parse(operList){
			var temp = operList.length;
			for(var x = 0; x < temp; x++){
				if(opersList.indexOf("*") != -1){
					var index = getPositionOpers("*");
					var star = parseFloat(numsList[index]) * parseFloat(numsList[index+1]);

					numsList.splice(index,2,star);
					operList.splice(index,1);
				}
				else if(opersList.indexOf("/") != -1){
					var index = getPositionOpers("/");
					var star = parseFloat(numsList[index]) / parseFloat(numsList[index+1]);

					numsList.splice(index,2,star);
					operList.splice(index,1);
				}
				else if(opersList.indexOf("+") != -1){
					var index = getPositionOpers("+");
					var star = parseFloat(numsList[index]) + parseFloat(numsList[index+1]);

					numsList.splice(index,2,star);
					operList.splice(index,1);
				}
				else if(opersList.indexOf("-") != -1){
					var index = getPositionOpers("-");
					var star = parseFloat(numsList[index]) - parseFloat(numsList[index+1]);

					numsList.splice(index,2,star);
					operList.splice(index,1);
				}
				else{
					alert("Oper error");
				}
			}
			console.log("result "+numsList);
		}

		//**************************************************
		

		function clearInput(){
			document.querySelector("input").value = "";
		}

		function clearArray(){
			numsList = [];
			opersList = [];
		}

		function displayMessage(inputUser){
			console.log(inputUser);
			console.log(numsList);
			console.log(opersList);
		}