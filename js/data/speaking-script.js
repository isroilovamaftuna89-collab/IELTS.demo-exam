window.SPEAKING_SCRIPT = {
  examinerName: 'Sarah',
  voiceLang: 'en-GB',
  rate: 0.95,
  // Part 1
  part1Intro: (firstName) => `Good morning, ${firstName}. My name is Sarah, and I will be your examiner today. It's nice to meet you.`,
  part1Confirm: (fullName) => `Thank you, ${fullName}. In this first part, I would like to ask you some questions about yourself and familiar topics. Let's begin.`,
  part1Ask: (text) => text,
  part1Ack: ["Thank you.", "I see.", "That's interesting.", "Alright, thank you."],
  // Part 2
  part2Intro: (firstName) => `Alright ${firstName}, now I'm going to give you a topic and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish. Do you understand?`,
  part2Cue: (topic) => `Here is your topic: ${topic}. You have one minute to prepare. Your preparation time starts now.`,
  part2Start: (firstName) => `All right, ${firstName}. Remember, you have one to two minutes for this. I'll tell you when the time is up. Please begin speaking now.`,
  part2End: (firstName) => `Thank you, ${firstName}. That is the end of part two.`,
  // Part 3
  part3Intro: (firstName) => `Thank you ${firstName}. We've been talking about the topic on your cue card. Now I'd like to discuss with you one or two more general questions related to this. Let's consider some broader issues.`,
  part3Ask: (text) => text,
  part3End: (firstName) => `Thank you very much, ${firstName}. That is the end of the speaking test.`
};