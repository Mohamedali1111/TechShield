module.exports = {
    title: "What Are Social Engineering Tactics?",
    intro:
      "Social engineering is a psychological manipulation technique that cybercriminals use to trick individuals into revealing sensitive information or performing actions that compromise security. Unlike technical hacking, social engineering exploits human behavior, emotions, and trust to achieve malicious goals. This module explores common tactics, real-world examples, and strategies to identify and prevent social engineering attacks.",
    sections: [
      {
        title: "Understanding Social Engineering",
        content:
          "Social engineering relies on human error rather than system vulnerabilities. Attackers manipulate emotions like fear, urgency, curiosity, or trust to deceive their targets. This section explains how social engineering works and why even the most secure systems can be compromised through human interaction.",
        examples: [
          {
            title: "The Classic 'Urgent Request' Scam",
            description:
              "Attackers send emails posing as high-ranking officials requesting immediate action, such as transferring funds or sharing credentials. The sense of urgency pressures the victim into acting without verification."
          },
          {
            title: "The Tech Support Hoax",
            description:
              "Fraudsters call pretending to be IT support, claiming there's an issue with the victim’s computer. They guide the victim to install malware disguised as 'diagnostic software.'"
          }
        ],
        resources: [
          
          {
            title: "How Social Engineering Works (Norton)",
            link: "https://us.norton.com/internetsecurity-emerging-threats-what-is-social-engineering.html"
          }
        ]
      },
      {
        title: "Common Social Engineering Techniques",
        content:
          "Attackers use various methods to manipulate their targets. This section covers the most common social engineering techniques, including phishing, pretexting, baiting, quid pro quo, and tailgating.",
        examples: [
          {
            title: "Phishing",
            description:
              "Emails or messages that appear to come from legitimate sources, tricking victims into clicking malicious links or sharing personal information."
          },
          {
            title: "Pretexting",
            description:
              "An attacker creates a fabricated scenario (or 'pretext') to gain the victim's trust and extract sensitive data. For example, pretending to be a bank representative to verify account details."
          },
          {
            title: "Baiting",
            description:
              "Offering something enticing to lure victims into a trap, like leaving infected USB drives labeled 'Confidential' in public places."
          }
        ],
        resources: [
          {
            title: "Recognizing Social Engineering Attacks (Kaspersky)",
            link: "https://www.kaspersky.com/resource-center/threats/what-is-social-engineering"
          },
          {
            title: "Common Social Engineering Techniques (Infosec Institute)",
            link: "https://www.infosecinstitute.com/topics/social-engineering/"
          }
        ]
      },
      {
        title: "Real-World Social Engineering Attacks",
        content:
          "History is filled with successful social engineering attacks that caused massive financial and reputational damage. This section highlights real-world case studies to showcase the impact of social engineering and lessons learned from these incidents.",
        examples: [
          {
            title: "The Twitter Bitcoin Scam (2020)",
            description:
              "Hackers used social engineering to gain access to Twitter's internal tools. They compromised high-profile accounts, including Elon Musk and Barack Obama, to promote a Bitcoin scam, stealing over $100,000 in cryptocurrency."
          },
          {
            title: "Target Data Breach (2013)",
            description:
              "Attackers tricked a third-party HVAC vendor into revealing credentials, leading to a breach of Target’s network. This resulted in the theft of credit card information from over 40 million customers."
          }
        ],
        resources: [
          {
            title: "Major Social Engineering Attacks in History (Verizon DBIR)",
            link: "https://www.verizon.com/business/resources/reports/dbir/"
          },
          {
            title: "Case Study: The Twitter Hack (BBC)",
            link: "https://www.bbc.com/news/technology-53425822"
          }
        ]
      },
      {
        title: "How to Protect Against Social Engineering",
        content:
          "Defending against social engineering requires a combination of awareness, critical thinking, and security practices. This section provides actionable tips to recognize and prevent social engineering attempts both in personal and professional environments.",
        examples: [
          {
            title: "Verify Before You Trust",
            description:
              "Always verify unexpected requests, even if they appear to come from trusted sources. Call the person directly using known contact information instead of replying to suspicious emails."
          },
          {
            title: "Be Cautious with Personal Information",
            description:
              "Avoid oversharing sensitive information on social media, as attackers often use this data for targeted attacks (also known as spear-phishing)."
          },
          {
            title: "Regular Security Training",
            description:
              "Organizations should conduct regular cybersecurity awareness training to help employees recognize and respond to social engineering tactics effectively."
          }
        ],
        resources: [
          {
            title: "Social Engineering Defense Strategies (SANS Institute)",
            link: "https://www.sans.org/security-awareness-training/"
          },
          {
            title: "How to Spot a Social Engineering Attack (Cybersecurity & Infrastructure Security Agency)",
            link: "https://www.cisa.gov/news-events/alerts/2020/social-engineering-attacks"
          }
        ]
      }
    ],
    xpReward: "+50 XP"
  };
  