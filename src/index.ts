import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event,say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Ho Ho Ho, <@${event.user}>! Glad to see you here.`)
        }
    });

    app.message(/(milk|elves|cookies|presents|gifts|snowman|christmas tree|snowflake)/i, async ({ context, say }) => {
  // RegExp matches are inside of context.matches
  const greeting = context.matches[0];
  await say(`Did someone say ${greeting}?? Santa approves! :cookie: `);
});

app.command('/wishlist', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`Ho Ho Ho! Santa is adding ${command.text} to your wishlist this Christmas!`);
});

    await app.start(process.env.PORT || 3000);
    
    app.logger.info("Your slack bot is running!");
})();