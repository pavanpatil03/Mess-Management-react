package com.mess.manager.member;

import com.mess.manager.member.dto.AttendanceRequest;
import com.mess.manager.member.dto.CreateMemberRequest;
import com.mess.manager.member.dto.MemberResponse;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = "http://localhost:5173")
public class MemberController {

    private final MemberService memberService;

    public MemberController(MemberService memberService) {
        this.memberService = memberService;
    }

    @GetMapping
    public List<MemberResponse> getMembers(@RequestParam(required = false) String search) {
        return memberService.getMembers(search);
    }

    @PostMapping
    public MemberResponse createMember(@Valid @RequestBody CreateMemberRequest request) {
        return memberService.createMember(request);
    }

    @PutMapping("/{memberId}/attendance")
    public MemberResponse updateAttendance(
            @PathVariable Long memberId,
            @Valid @RequestBody AttendanceRequest request
    ) {
        return memberService.updateAttendance(memberId, request);
    }

    @PutMapping("/{memberId}")
    public MemberResponse updateMember(
            @PathVariable Long memberId,
            @Valid @RequestBody CreateMemberRequest request
    ) {
        return memberService.updateMember(memberId, request);
    }

    @DeleteMapping("/{memberId}")
    public void deleteMember(@PathVariable Long memberId) {
        memberService.deleteMember(memberId);
    }
}
