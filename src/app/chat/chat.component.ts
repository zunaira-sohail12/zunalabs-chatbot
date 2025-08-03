import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { map, Observable } from 'rxjs';

interface ChatEntry {
  question: string;
  answer?: string; // will be filled asynchronously
  loading: boolean;
  chatmsg: boolean;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})


export class ChatComponent implements OnInit {
  questio: any;
  username: any;
  loading = false;
  chatmsg = false;
  sessionKey = 'api_session';
  msg_seq = 0;
  sessionVal: any;
  quest: any = "";
  answer: any;
  time = '';
  responseTime: any;


  chat: any = [];
  answ: any = [];
  ques: any = [];

  chats: ChatEntry[] = [];

  constructor(private http: HttpClient) { }


  ngOnInit() {
    this.sessionVal = sessionStorage.getItem(this.sessionKey);
    this.username = sessionStorage.getItem("username");
  }

  saveData(key: string, value: string) {
    localStorage.setItem(key, value);
  }
  getData(key: string) {
    return localStorage.getItem(key)
  }
  removeData(key: string) {
    localStorage.removeItem(key);
  }
  clearData() {
    localStorage.clear();
  }
  getAllData() {
    // return JSON.stringify(localStorage);
    var obj = JSON.parse(JSON.stringify(localStorage));
    var res = [];

    for (var i in obj)
      res.push(obj[i]);
  }

   async sendingMsg(question: any) {
    let startTime = Date.now();
      this.time = new Date().toISOString();
    this.chatmsg = true;
    this.loading = true;
    this.quest = question;

    this.saveData(this.msg_seq.toString(), question);
    this.ques.push(question);
    const result = await this.getMessages(question);
    let endTime = Date.now();
    this.sleep(1000);
    this.chat.push(question);
    console.log("Answer in chat::" + this.answer);
    if (result !== '' && result != null) {
      this.responseTime = endTime - startTime;
      this.time = new Date().toISOString();
      this.chat.push(result);
    }
    else{
      this.responseTime = endTime - startTime;
      this.time = new Date().toISOString();
      this.chat.push("bot loading");
      this.loading = false;
      this.chatmsg = false;
    }
    this.questio = "";
    this.chatmsg = false;
  }


  async getMessages(quest: any): Promise<string> {
    console.log("Session Key::" + sessionStorage.getItem(this.sessionKey));
    console.log("Question::" + quest);
    const body = {
      "sourceId": sessionStorage.getItem(this.sessionKey),
      "question": quest
    };
    console.log("Body::" + JSON.stringify(body));
    try {
      const data: any = await this.http.post('http://3.250.150.58:8000/msg', body).toPromise();
      this.loading = false;
      this.chatmsg = false;
      console.log("Response::" + JSON.stringify(data));
      this.answer = data.content;
      console.log("Answer Response::" + this.answer);
      return this.answer;
    } catch (err: any) {
      this.loading = false;
      this.chatmsg = false;
      this.answer = err.toString();
      console.log("Answer Error::" + this.answer);
      return "";
    }
  }

/* getMessages(quest: any): any {
    console.log("Session Key::" + sessionStorage.getItem(this.sessionKey));
    console.log("Question::" + quest);
    const body = {
      "sourceId": sessionStorage.getItem(this.sessionKey),
      "question": quest
    };
    console.log("Body::" + JSON.stringify(body));
    return this.http.post('http://3.250.150.58:8000/msg', body).pipe(
      map((data: any) => {
        this.loading = false;
        this.chatmsg = false;
        console.log("Response::" + JSON.stringify(data));
        return data.content;
      })
    );
  } */


  /*getMessages(quest:any) 
    {
    console.log("Session Key::"+sessionStorage.getItem(this.sessionKey));
    console.log("Question::"+quest);
    const formData: FormData = new FormData();
        const body = {
        "sourceId":sessionStorage.getItem(this.sessionKey),
        "question":quest
        }
        console.log("Body::"+JSON.stringify(body));
        this.http.post('http://3.250.150.58:8000/msg', body).pipe(
      map(res => this.answer)
              
    );
      this.loading = false;
          this.chatmsg = false;
          console.log("Answer::"+this.answer);
  } */


  sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
