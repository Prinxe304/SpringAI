package com.example.springai;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/ai")
@CrossOrigin(origins = "*")
public class Aichat {

    private final ChatClient chatClient;


    public Aichat(ChatClient.Builder builder){
        this.chatClient = builder.build();
    }

    @PostMapping("/chat")
    public Map<String, String> talk(@RequestBody Map<String , String> data){
        try {
            String question = data.get("question");

            String answer = chatClient.prompt()
                    .user(question)
                    .call()
                    .content();

            return Map.of("answer", answer);

        } catch (Exception e) {
            return Map.of("answer", "AI service is currently unavailable. Please check API quota." + e.getMessage());
        }
    }



}
