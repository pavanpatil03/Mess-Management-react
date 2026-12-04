package com.mess.manager.member;

import com.mess.manager.member.dto.AttendanceRequest;
import com.mess.manager.member.dto.CreateMemberRequest;
import com.mess.manager.member.dto.MemberResponse;
import jakarta.persistence.EntityNotFoundException;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MemberService {

    private final MemberRepository memberRepository;

    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    public List<MemberResponse> getMembers(String search) {
        List<Member> members = (search == null || search.isBlank())
                ? memberRepository.findAll()
                : memberRepository.findByNameContainingIgnoreCaseOrderByNameAsc(search);

        return members.stream()
                .sorted(Comparator.comparing(Member::getName))
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public MemberResponse createMember(CreateMemberRequest request) {
        Member member = new Member();
        member.setName(request.name().trim());
        member.setContactNo(request.contactNo().trim());
        member.setJoiningDate(request.joiningDate());
        member.setExpiryDate(request.expiryDate());
        member.setPresentToday(false);
        member.setLastAttendanceDate(LocalDate.now());

        return toResponse(memberRepository.save(member));
    }

    @Transactional
    public MemberResponse updateAttendance(Long memberId, AttendanceRequest request) {
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new EntityNotFoundException("Member not found"));

        member.setPresentToday(request.isPresentToday());
        member.setLastAttendanceDate(request.date());

        return toResponse(memberRepository.save(member));
    }

    @Transactional
    public MemberResponse updateMember(Long memberId, CreateMemberRequest request) {
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new EntityNotFoundException("Member not found"));
        String contactNo = request.contactNo().trim();
        boolean contactExists = memberRepository.findAll().stream()
                .anyMatch(existing -> !existing.getId().equals(memberId)
                        && existing.getContactNo().equals(contactNo));
        if (contactExists) {
            throw new IllegalArgumentException("Contact number already exists");
        }

        member.setName(request.name().trim());
        member.setContactNo(contactNo);
        member.setJoiningDate(request.joiningDate());
        member.setExpiryDate(request.expiryDate());
        return toResponse(memberRepository.save(member));
    }

    @Transactional
    public void deleteMember(Long memberId) {
        if (!memberRepository.existsById(memberId)) {
            throw new EntityNotFoundException("Member not found");
        }
        memberRepository.deleteById(memberId);
    }

    private MemberResponse toResponse(Member member) {
        return new MemberResponse(
                member.getId(),
                member.getName(),
                member.getContactNo(),
                member.getJoiningDate(),
                member.getExpiryDate(),
                member.isPresentToday(),
                member.getLastAttendanceDate()
        );
    }
}
