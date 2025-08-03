import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserComponent } from './user/user.component';
import { ChatComponent } from './chat/chat.component';

const routes:Routes=[
  {
    path:'chat',
    component:ChatComponent
  },
  {
    path:'account',
    component:UserComponent
  }
  ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
