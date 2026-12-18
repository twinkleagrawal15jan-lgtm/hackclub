//my First use of typescript init?
import { App } from "@slack/bolt"; 
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,deferInitialization:true,
});

    //welcome message
    app.event('member_joined_channel',async ({event,say})=>{
        if(event.channel=== process.env.CHANNEL_ID!){
            await say(`Welcome <@${event.user}>`);
        }
    })
    //Bye Msg
    app.event("member_left_channel", async ({ event, say }) => {
      if (event.channel === process.env.CHANNEL_ID!) {
        await say(`Cya <@${event.user}>`);
      }
    });


    //a reference to somthing
    app.message("Hii", async ({ message, say }) => {
      if (
        message.subtype === undefined ||
        message.subtype === "bot_message" ||
        message.subtype === "file_share" ||
        message.subtype === "thread_broadcast"
      ) {
        await say(`Hello<@${message.user}> !`);
      }
    });



    // copy cat
    app.command("/mecho", async ({ command, ack, respond }) => {
      await ack();
      await respond(`${command.text} Meow!`);
    });

export default {fetch: receiver.fetch};