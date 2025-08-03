import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
sessionKey = 'api_session';
  trainFile:any;
  trainFileName:any;
  SourceId:any;
  createURLTrainResp:any; 
  createPDFTrainResp:any;  

  createAcctResp:any;
  constructor(private http: HttpClient,private route: Router){}


chatbot()
{
  //sessionStorage.setItem(this.sessionKey, "1234567890");
  this.route.navigate(['/chat']);
}


  selectTrainFiles(event:any) {
    //  console.log(event.target['files'][0]| null);
      this.trainFile= event.target.files[0];
      this.trainFileName= event.target.files[0].name;
    }

createImageUpload(event:any,userid:any){}
createURLTrain(url:any){}
createAccount(username:any,email:any,userid:any){}

saveAcccount(email:any,username:any){
  this.saveUsername("username",username);  
  this.createAcctResp="Account created successfully";

}



createPDFTrain(){
  console.log("Train File Name::"+this.trainFileName);
  console.log(this.trainFile);
  const formData: FormData = new FormData();

    let url="http://3.250.150.58:8000/uploading"; 

    formData.append("files",this.trainFile,this.trainFileName);
    this.http.post(url, formData)
    .subscribe(data => {
      console.log(data);
    //  this.createImgUploadResp=JSON.parse(JSON.stringify(data));
      this.createPDFTrainResp="File uploaded successfully";
    this.SourceId=JSON.parse(JSON.stringify(data)).sourceId;
      console.log("PDF Response::"+this.createPDFTrainResp);
        sessionStorage.setItem(this.sessionKey, this.SourceId);
    },err=>{
      // ret_result=err.toString; 
      console.log(err);
      });  
}

saveUsername(key:any,value:any)
{
  sessionStorage.setItem(key,value);
}
}
