import { AccessToken } from 'livekit-server-sdk';
import fetch from 'node-fetch';
import say from 'say';
import dotenv from 'dotenv';
dotenv.config();

const { LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET, BACKEND_URL } = process.env;

async function main() {
  console.log(' Initializing simulated LiveKit call...');

  // generate a LiveKit token
  const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
    identity: 'demo-agent',
    ttl: '1h',
  });
  at.addGrant({ roomJoin: true, room: 'demo-room' });
  const token = await at.toJwt();

  console.log(' Token generated successfully (truncated):', token.substring(0, 40) + '...');
  console.log(` This token would connect to: ${LIVEKIT_URL}`);

  // Simulate AI handling a call
  const question = 'Do you offer beard trimming?';
  console.log(` Incoming caller asks: "${question}"`);

  try {
    const res = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName: 'Alice', question }),
    });

    const data = await res.json();

    let voiceResponse = '';

    if (data?.data?.action === 'escalate') {
      voiceResponse = 'Let me check with my supervisor and get back to you.';
      console.log(' AI (voice):', voiceResponse);
      console.log(' Escalation triggered in backend.');
    } else {
      voiceResponse = data?.data?.answer || 'Here’s what I found.';
      console.log(' AI (voice):', voiceResponse);
      console.log(' Answered directly.');
    }

    //  Speak the voice response aloud
    say.speak(voiceResponse, 'Microsoft David Desktop', 1.0, (err) => {
      if (err) {
        console.error('Voice output failed:', err);
      } else {
        console.log(' Voice response played successfully.');
      }
    });
  } catch (err) {
    console.error(' Backend request failed:', err.message);
  }

  console.log(' Call ended (simulation complete).');
}

main().catch(console.error);
