#!/usr/bin/env python3
"""Build Codeex's own UI on the fixed, user-supplied 603 client."""
from pathlib import Path
import argparse
import json
import re
import struct
import sys
import zipfile

from codeex_hbc import Editor, Table, check, compile_helpers
sys.path.insert(0, str(Path(__file__).resolve().parent / "packaging"))
import variant as base

ROOT = Path(__file__).resolve().parent
RELEASE_BUILD = base.V1_BUILD
UNDEFINED, FALSE, TRUE = 147, 150, 149


def closure(reg, env, fid):
    return struct.pack("<BBBH", 132, reg, env, fid)


def literal(reg, idx):
    return struct.pack("<BBI", 145, reg, idx)


def replace_prop(e, function, position, name, value=UNDEFINED):
    op, dst, _, _, idx = struct.unpack_from("<BBBBH", e.body(function), position)
    check(op == 69 and e.text(idx) == name, f"Unrecognized {function}+{position} property")
    e.patch(function, position, position + 6, bytes([value, dst]) * 3)


def tabs(e):
    # The two original controls keep their native accessibility, active color
    # and tap handlers. The bool is captured only for the service selector.
    label = struct.pack("<BBH", 144, 5, 42879)
    label += literal(15, e.constant("Codex"))
    label += bytes([214, 10, 7, 5]) + literal(15, e.constant("Deepseek"))
    label += bytes([16, 7, 7]) * 5 + bytes([UNDEFINED, 2]) * 2
    e.patch(28927, 69, 108, label, opcode=144)
    # Use the existing accent/secondary theme colors. The native Pressable
    # grows along with its label, retaining keyboard and screen reader support.
    style = closure(17, 2, e.helpers["codeexTab"]) + bytes([111, 17, 17, 2, 12, 18])
    e.patch(28927, 389, 409, style + e.body(28927)[389:399], resize=True)
    e.patch(18252, 135, 144, literal(5, e.constant("Deepseek / Codex")) + bytes([16, 5, 5]), opcode=144)

    # Keep the original two-state toggle. A phone that first paired only
    # Codex should see its own workspaces instead of a blank DSH drawer.
    initial = closure(37, 3, e.helpers["codeexSelected"]) + bytes([112, 84, 37, 3, 84, 35, 31])
    # SideDrawer stores the selected tab into environment slot 6 at +178.
    # Partition both sources before live refs, search, reordering and render.
    choose = closure(37, 3, e.helpers["codeexDrawer"])
    choose += bytes([FALSE, 38, 112, 31, 37, 3, 31, 84, 38])
    choose += bytes([TRUE, 38, 112, 35, 37, 3, 35, 84, 38])
    choose += closure(37, 3, e.helpers["codeexFlat"]) + bytes([111, 31, 37, 3, 31, 35, FALSE, 84])
    e.patch(18199, 182, 182, choose, opcode=69, resize=True)
    e.patch(18199, 178, 182, initial + e.body(18199)[178:182], opcode=55, resize=True)
    # Local to the drawer: do not change the empty state in global search.
    for pos, dst in [(3551, 90), (3770, 85)]:
        hint = literal(dst, e.constant("暂无会话。可在「设置 → 设备管理 → ＋」添加服务。"))
        e.patch(18298, pos, pos + 9, hint + bytes([16, dst, dst]), opcode=144)

    # Put the selector above Attention. A newly active conversation used to
    # shift the tabs down by a row, moving the second tap onto a session.
    # Preserve both native elements and their original hooks and gestures.
    body = e.body(18298)
    check(body[2363:2371] == bytes([9, 49, 2, 0, body[2852], 49, 50, 0])
          and body[2848:2856] == bytes([9, 70, 2, 0, body[2852], 70, 50, 0]),
          "Unexpected drawer headers")
    put = body[2852]
    # Save the element in r49 until we have the whole header. The inner
    # children are [selector, attention, groups] and the outer array has one
    # fragment. Keep the header clear of the status bar and cutout.
    inset = bytes([137, 73, 1]) + closure(74, 2, e.helpers["codeexHeader"])
    inset += bytes([111, 72, 74, 2, 72, 73])
    e.patch(18298, 4109, 4113, [9, 49, 1, 0, put, 49, 50, 0], opcode=put, resize=True)
    e.patch(18298, 3990, 3994, [put, 70, 71, 2], opcode=put)
    e.patch(18298, 2848, 2856, [9, 70, 3, 0, put, 70, 50, 0, put, 70, 49, 1], opcode=9, resize=True)
    e.patch(18298, 2503, 2503, inset, resize=True)
    check(struct.unpack_from("<i", body, 2377)[0] == 1650, "Unexpected drawer branch")
    e.patch(18298, 2377, 2381, struct.pack("<i", 1654 + len(inset)))
    e.patch(18298, 2363, 2371, [16, 49, 50, 16, 49, 49, UNDEFINED, 50], opcode=9)

    # Clear bulk selection on either change of service. Never act on hidden
    # rows from the previous tab.
    e.patch(18149, 18, 21, [16, 0, 0], opcode=179)

    # The old selector short-circuited taps and refresh on the second tab.
    for fid, pos in [(18152, 38), (18171, 192), (18188, 118), (18298, 65),
                     (35616, 12), (35617, 12)]:
        replace_prop(e, fid, pos, "archivedView", FALSE)
    for fid in (27504, 28723):
        e.patch(fid, 7, 13, [16, 3, 3] * 2, opcode=178)
    for fid, pos, reg in [(17183, 1934, 67), (18145, 3774, 43)]:
        e.patch(fid, pos, pos + 3, [16, reg, reg], opcode=177)
    # Preserve hooks and their order in DrawerViewOptionsMenu.
    e.patch(18369, 153, 153, [FALSE, 18], opcode=55, resize=True)

    # ChatInputBarInner already supports bypassing the running-turn chooser.
    # Session ID and the original preference are still live at this branch join.
    immediate = closure(55, 1, e.helpers["codeexImmediate"]) + bytes([111, 6, 55, 1, 29, 6])
    e.patch(18402, 493, 493, immediate, opcode=69, resize=True)


def left_drawer_only(e):
    # EdgeRail is a separate floating control above AppContent. It used to
    # overlap the send button when the keyboard was open. Do not mount it.
    check(e.body(5618)[12202:12206] == bytes([90, 42, 43, 1]), "Unexpected edge rail")
    # file_details replaces the complete EdgeRail branch below.
    for pos, child in [(5293, 3), (5391, 4)]:
        check(e.body(9763)[pos+6:pos+10] == bytes([90, 40, 41, child]), "Unexpected edge settings")
        e.patch(9763, pos, pos + 6, [148, 41] * 3, opcode=111)

    # Leave the shared SideDrawer and the chat menu intact. Both the normal
    # and local chat use HomeDrawerShell. Don't invoke their right renderers
    # or include a placeholder view in the stack.
    shell = e.body(19031)
    check(shell[1816:1821] == bytes([110, 8, 30, 2, 19]) and
          shell[3069:3073] == bytes([90, 18, 11, 1]), "Unexpected phone drawer")
    e.patch(19031, 1816, 1821, [148, 8, 16, 8, 8], opcode=110)
    e.patch(19031, 3061, 3081, [9, 18, 3, 0, 90, 18, 12, 0, 90, 18, 14, 1,
                                90, 18, 15, 2, 148, 11, 148, 11], opcode=9)
    # Remove the now misleading two-sided tutorial, including its timer.
    e.patch(27512, 0, len(e.body(27512)), [UNDEFINED, 0, 118, 0], opcode=52, resize=True)
    e.patch(17183, 5883, 5922, [], opcode=179, resize=True)
    # Clamp JS requests in the phone (left, right) and tablet (right, left)
    # controllers. A rotation must not restore a previous split pane.
    e.patch(29925, 26, 29, [139, 3, 0], opcode=137)
    e.patch(28511, 11, 14, [139, 12, 0], opcode=137)
    for pos in (1535, 1570, 1590):
        replace_prop(e, 17995, pos, "restoreRight", FALSE)
    # The tail of TabletLayout has no incoming branches across these spans.
    # Drop the entire right column and its drag handle, leaving sidebar + chat.
    e.patch(17995, 3416, 3641, [], opcode=68, resize=True)
    e.patch(17995, 3267, 3397, [], opcode=148, resize=True)
    e.patch(17995, 3259, 3263, [9, 23, 1, 0], opcode=9)
    e.patch(17995, 3083, 3087, [9, 18, 2, 0], opcode=9)

    # Reanimated executes these worklets on the UI thread before React sees
    # an event. Preserve their compiler-generated bindings and finish hooks.
    # A negative drag can close the left pane but must never move a closed
    # chat, show a dim layer, or change which pane owns an interrupted swipe.
    def worklet(index, name, code):
        source = e.text(index)
        head, sep, _ = source.partition("=this.__closure;")
        check(sep and head.startswith("(function " + name + "("), f"Unexpected worklet {index}")
        e.rewritten[index] = head + sep + code + "})"

    worklet(77492, "useHomeDrawerGestureTs5",
            "if(!gestureAccepted.value)return;"
            "const dx=event.translationX;"
            "if(dx>0)activePane.value=1;"
            "progress.value=Math.max(0,Math.min(1,gestureStartProgress.value+dx/panelWidth));")
    worklet(73163, "useHomeDrawerGestureTs6",
            "if(!gestureAccepted.value)return;gestureSettled.value=true;"
            "const vx=event_0.velocityX;"
            "const left=vx>420||(vx>=-420&&progress.value>=0.35)?1:0;"
            "landDrawers(left,0,vx/panelWidth,0);runOnJS(applyDrawerState)(left,0);")
    worklet(74403, "useHomeDrawerGestureTs2",
            "leftOpenSV.value=left_0;rightOpenSV.value=0;rightProgress.value=0;"
            "if(motionEnabled)springDrawer(progress,left_0,velLeft);else progress.value=left_0;")
    worklet(74557, "useTabletSwipeGestureTs4",
            "if(drawerOff.value)return;const drag=event_0.translationX/sidebarWidth;"
            "if(drag>0||closeLeftOnSwipe.value)"
            "leftOut.value=Math.max(0,Math.min(1,gestureStartLeft.value-drag));")
    worklet(77526, "useTabletSwipeGestureTs5",
            "gestureSettled.value=true;if(drawerOff.value)return;"
            "const vx=event_1.velocityX,dx=event_1.translationX;"
            "let target=gestureStartLeft.value;"
            "if(dx<0&&closeLeftOnSwipe.value)target=vx<-420||-dx>sidebarWidth*0.5?1:0;"
            "if(dx>=0&&(vx>420||dx>sidebarWidth*0.5))target=0;"
            "runOnJS(settle)(0,target,-vx/sidebarWidth);")
    e.rewritten[33257] = "预览已经断开，请重新点一次地址。"


def no_archive(e):
    # Disable the callback at the source and all standalone row renderers.
    # Do this before inserting code in the drawer. Nothing is unarchived or deleted.
    disabled = {
        "onArchiveSession": [(18199, 140), (18298, 153), (16353, 129), (16379, 70),
                             (16401, 205), (16418, 114), (18326, 103), (27548, 235)],
        "onUnarchiveSession": [(18199, 160), (18298, 131), (27548, 255)],
        "onUnarchive": [(16379, 90), (16401, 215)],
        "onClearArchivedSessions": [(18199, 260), (18298, 119), (27548, 342)],
        "batchArchive": [(18326, 66)],
        "archiveBySwipe": [(16401, 91)],
    }
    for name, props in disabled.items():
        for fid, pos in props:
            replace_prop(e, fid, pos, name)
    # DrawerSelectionBar: leave Tag + Mark read. The separate workspace
    # removal action is unaffected. Don't create a third (empty) button.
    e.patch(18372, 567, 571, [9, 6, 2, 0], opcode=9)
    e.patch(18372, 606, 637, [175, 31] + [16, 6, 6] * 9 + [UNDEFINED, 19])


def membership(e):
    # This loop is inside a try/finally. Keep all splice lengths and branch
    # boundaries identical so that the original iterator cleanup is preserved.
    code = bytes([110, 16, 23, 6, 24])
    code += struct.pack("<BiB", 180, 403 - 199, 16)
    code += closure(24, 6, e.helpers["codeexGroupKey"])
    code += bytes([112, 16, 24, 6, 17, 16, 22])
    code += struct.pack("<BiB", 180, 403 - 217, 16) + bytes([UNDEFINED, 24]) * 2
    e.patch(12633, 194, 227, code, opcode=110)
    # Prefer an explicit sessionIds association to cwd. An unassigned Codex
    # session in an existing DSH directory must stay in Codex's default group.
    block = e.body(12633)
    e.patch(12633, 625, 675, block[657:675] + bytes([210, 32, 21, 8]) + block[625:653], opcode=68)


def device_note(e):
    note = e.helpers["codeexRelayNote"]
    # Pass the session and the heartbeat to the sanitizing helper. No network
    # calls or credential changes. The normal update continues unchanged.
    cache = bytes([137, 7, 2, 137, 6, 1, UNDEFINED, 8]) + closure(9, 8, note)
    e.patch(10276, 0, 0, cache + bytes([112, 5, 9, 8, 6, 8, 7]), opcode=137, resize=True)
    # The original note was single-line. Allow a second line for the endpoint.
    write = e.full(18270)[1][9]
    allow_lines = bytes([139, 44, 5]) + struct.pack("<BBBBH", 74, 39, 44, write, 171)
    e.patch(18270, 1817, 1817, allow_lines, opcode=82, resize=True)
    e.headers[18270][9] = write + 1
    for start, dest, param in [(1780, 44, 42), (1375, 26, 1)]:
        style = closure(dest, 1, e.helpers["codeexDeviceStyle"]) + bytes([110, dest, dest, 1, param])
        if start == 1780:
            e.patch(18270, 1757, 1760, [179, 70 + len(allow_lines) + len(style) - 6, 42], opcode=179)
        e.patch(18270, start, start + 6, style, opcode=69, resize=True)
    code = closure(8, 1, note) + bytes([112, 5, 8, 1, 38, 5, 11])
    e.patch(18270, 514, 514, code, opcode=68, resize=True)


def tunnel_compat(e):
    # DSHP2P and DSHTailcat use the same Go library. Their callers already
    # handle an unavailable module. Leave the ordinary relay and LAN untouched.
    for fid, src, dst in [(11167, 0, 0), (11168, 2, 2), (11170, 0, 1), (11171, 0, 2),
                          (10901, 0, 0), (10902, 2, 2), (10904, 2, 3), (10917, 5, 7), (10919, 5, 5)]:
        scratch = e.full(fid)[1][7]
        code = bytes([UNDEFINED, scratch]) + closure(scratch + 1, scratch, e.helpers["codeexTunnel"])
        code += bytes([TRUE if fid < 11000 else FALSE, scratch + 2])
        code += bytes([111, dst, scratch + 1, scratch, src, scratch + 2])
        pos = 137 if fid == 10919 else 7
        end = pos + 11
        if fid == 10917:
            end = 29
            code += bytes([16, 5, 7])
        if fid == 10919:
            e.patch(fid, 127, 133, struct.pack("<BiB", 178, 136 + len(code) - 11, 4), opcode=178)
        e.patch(fid, pos, end, code, opcode=68, resize=True)
        e.headers[fid][7] += 14


DISPLAY_NAME = re.compile(r"(?<![a-zA-Z0-9_])ai[ _\u00a0\u2010-\u2015-]?hub(?![a-zA-Z0-9_])", re.I)
TECHNICAL_NAMES = {
    "ai-hub-logo", "ai-hub-logo-dark", "aihub.lifetime", "aihub.monthly", "aihub.quarter",
    "aihub-local-codex", "aihub-local-codex-", "ai-hub-de-1.wnluo.com", "ai-hub-jd-1.wnluo.com",
}


def branded_text(text):
    # Preserve server addresses, product IDs, and the asset registry.
    if text in TECHNICAL_NAMES or not DISPLAY_NAME.search(text):
        return text
    return "".join(part if "://" in part else DISPLAY_NAME.sub("Codeex", part)
                   for part in re.split(r"([a-zA-Z]+://[^\s]+)", text))


def verify_brand(table):
    check(table.text(800) == "Codeex", "Unexpected application name")
    for i in range(table.count):
        text = table.text(i)
        check(branded_text(text) == text, f"Old product name in display string {i}")


def identity(e, build):
    check(e.text(800) == "AI-HUB", "Unexpected product name")
    for i in range(e.count):
        text = e.rewritten.get(i, e.text(i))
        replacement = branded_text(text)
        if replacement != text:
            e.rewritten[i] = replacement
    check(e.text(81829).startswith("黔ICP备"), "Unexpected footer")
    e.rewritten[81827] = ""
    e.rewritten[81829] = ""
    # The initial choice is Simplified Chinese. An explicit user choice,
    # including 'system', still takes precedence on later launches.
    check(e.text(48599) == "zh-Hans", "Missing zh-Hans dictionary")
    for pos in (242, 250):
        e.patch(500, pos, pos + 4, struct.pack("<BBH", 144, 10, 48599), opcode=144)
    e.rewritten.update({
        33662: "在手机上继续电脑里的对话",
        33327: "切换 Codex 和 Deepseek 工作区",
        32507: "查看历史消息，随时追加指令",
        36901: "分别配对，独立运行",
        33029: "Codex 和 Deepseek 各有自己的二维码。可以只连接一个，也可以添加两个。",
        33031: "连接 Codex",
        34380: "打开电脑上的 Codeex，扫描配对二维码。使用 Codex 时可以退出 DeepSeek Harness。",
        34896: "连接 Deepseek",
        35529: "打开 DeepSeek Harness，点击左下角的手机图标{phoneIcon}，扫描配对二维码。",
        33030: "添加另一项服务",
        36363: "在设备管理里添加设备，再扫另一个二维码。已经配对的服务无需重复扫码。",
        34242: "切换工作区",
        35499: "打开侧栏，点 Deepseek 或 Codex。两边的设备、项目和中继设置彼此独立。",
        35322: "连接 Codex 或 Deepseek",
        32336: "扫描电脑上 Codeex 或 DeepSeek Harness 的二维码，每个服务单独配对",
    })
    # Remove the separator and the upstream update link from the pairing screen.
    e.patch(15788, 4188, 4192, [148, 33, 148, 33], opcode=90)
    e.patch(15788, 3970, 3974, [9, 32, 1, 0], opcode=9)
    for p, value in [(69, base.version_name(build)), (81, str(build)), (93, base.PACKAGE)]:
        e.patch(609, p, p + 6, literal(1, e.constant(value)), opcode=145)
    # Android's shared OTA and APK policy gate. The signed package is maintained
    # manually and Android's package verification remains untouched.
    e.patch(8858, 0, 15, [FALSE, 0, 118, 0], opcode=145, resize=True)


def settings(e):
    # Keep the original order and event handlers of the surrounding rows.
    # Remove the heading, privacy/sponsor/about card and Telegram/filing footer.
    # React ignores null children, leaving no separator or invisible hit region.
    screen = e.body(9763)
    for pos, reg, child in [(8480, 34, 10), (9012, 34, 11), (9313, 31, 13)]:
        check(screen[pos + 6:pos + 10] == bytes([90, 30, reg, child]), "Unexpected settings child")
        e.patch(9763, pos, pos + 6, bytes([148, reg]) * 3, opcode=111)
    check(screen[8051:8056] == closure(47, 10, 22176), "Unexpected settings update callback")
    check(e.text(47586) == "settings.update.title" and e.text(44961) == "settings.privacy.group",
          "Unexpected settings labels")
    # The parent Metro module holds react-native in environment slot 4.
    original = e.body(22176)
    check(original.hex() == "3401003b02010e9001baaf93006e010200017601", "Update callback changed")
    callback = bytes([52, 1, 1, 59, 2, 1, 4]) + closure(1, 1, e.helpers["codeexOpenUpdates"])
    callback += bytes([UNDEFINED, 0, 110, 1, 1, 0, 2, 118, 1])
    e.patch(22176, 0, len(original), callback, opcode=52, resize=True)
    summary = literal(47, e.constant("Codeex 更新与新版本提醒")) + bytes([16, 47, 47]) * 5 + bytes([UNDEFINED, 49])
    e.patch(9763, 8024, 8047, summary)


def file_details(e):
    # AppContent's unused rail slot is inside the existing theme providers.
    # Read React from the Metro module, RN and colors from live registers.
    # Use AppContent's safe-area provider (dependency 43) even when Android
    # letterboxes a phone window on a tablet with a persistent taskbar.
    check(e.body(5618)[3999:4003] == bytes([94, 16, 24, 43]), "Safe area dependency changed")
    show = bytes([59, 44, 23, 3, 94, 45, 24, 43, 110, 45, 25, 3, 45])
    show += bytes([9, 46, 2, 0, 90, 46, 35, 0, 90, 46, 45, 1])
    show += closure(43, 27, e.helpers['codeexFileHost']) + bytes([112, 43, 43, 3, 44, 20, 46])
    e.patch(5618, 12155, 12202, show, opcode=148, resize=True)

    # Keep the original linked-file viewer and the encrypted transfer service.
    # Module dependency 19 provides the client's supported format predicates.
    check(e.body(1840)[614:619] == closure(5, 2, 12738), "Unexpected file service")
    wrap = bytes([94, 7, 3, 19, 110, 7, 6, 1, 7])
    wrap += closure(8, 2, e.helpers['codeexLink']) + bytes([112, 5, 8, 1, 5, 9, 7])
    e.patch(1840, 619, 619, wrap, opcode=74, resize=True)

    # TurnTailCards. Wrap the action before useCallback. Pass the owning
    # session and API, so switching devices cannot retarget a tap.
    check(e.body(17775)[1555:1560] == closure(10, 10, 34687), "Unexpected card action")
    wrap = closure(23, 19, e.helpers['codeexCard']) + bytes([112, 10, 23, 1, 10, 18, 33])
    e.patch(17775, 1560, 1560, wrap, opcode=111, resize=True)
    # A non-previewable tile still has details. Keep offline, busy, selection
    # and cancel handling and the viewer's own format check.
    e.patch(34711, 607, 610, [16, 9, 9], opcode=179)


def activity_lines(e):
    # ChatMessageRegion. Capture React/RN and the same visible chat, theme,
    # session and message window as the list. r86 and r87 are free after
    # useLocalChatReading's final generic Call. No branches cross either splice.
    chat = e.body(17191)
    check(chat[2013:2021] == bytes([82, 13, 19, 3, 82, 13, 18, 4])
          and chat[2979:] == bytes([111, 5, 7, 1, 6, 5, 118, 5]), "Unexpected chat region")
    # Reuse the native "completed" disclosure. Capture the same process ID
    # and row objects used by useChatRowRenderer, including paged history.
    for pos, dst, name in ((899, 58, "renderRows"), (1193, 42, "openProcessId"),
                           (1199, 71, "setOpenProcessId")):
        op, reg, _, _, idx = struct.unpack_from("<BBBBH", chat, pos)
        check(op == 69 and reg == dst and e.text(idx) == name, f"Unexpected chat binding: {name}")
    capture = bytes([9, 86, 11, 0, 59, 87, 23, 2, 90, 86, 87, 0, 59, 87, 23, 3, 90, 86, 87, 1])
    for index, reg in enumerate((31, 30, 56, 37, 19, 83, 58, 42, 71), start=2):
        capture += bytes([90, 86, reg, index])
    wrap = closure(6, 1, e.helpers['codeexActivityScope']) + bytes([111, 5, 6, 1, 86, 5])
    e.patch(17191, 2985, 2985, wrap, opcode=118, resize=True)
    e.patch(17191, 2017, 2017, capture, opcode=82, resize=True)

    # MessageBubbleMemo. The special wake/command/error rows bypass this
    # return. Rebase all five long branches that skip the regular message.
    bubble = e.body(17616)
    check(bubble[6836:6844] == bytes([111, 14, 16, 3, 15, 14, 118, 14]), "Unexpected message row")
    after = bytes([137, 15, 1]) + closure(16, 3, e.helpers['codeexAfterMessage'])
    after += bytes([112, 14, 16, 3, 14, 13, 15])
    for pos, target in [(2122, 7032), (2138, 6978), (2154, 6928), (2170, 6886), (2186, 6844)]:
        check(bubble[pos] == 213 and struct.unpack_from("<i", bubble, pos + 1)[0] == target - pos,
              "Unexpected message branch")
        e.patch(17616, pos + 1, pos + 5, struct.pack("<i", target - pos + len(after)))
    e.patch(17616, 6842, 6842, after, opcode=118, resize=True)

    # RunningStatusStrip. Both branches choose the last frame at +1562.
    # Keep all original lost-link handling, retry logic and elapsed timers.
    check(e.body(17959)[1562:1566] == bytes([28, 6, 11, 0]), "Unexpected idle timer")
    clock = closure(39, 50, e.helpers['codeexProgressTime']) + bytes([112, 11, 39, 2, 34, 19, 11])
    e.patch(17959, 1562, 1562, clock, opcode=28, resize=True)


def build_bundle(apk, hermesc, build=RELEASE_BUILD):
    check(base.file_digest(apk) == base.BASE_DIGEST, "Use the original 0.5.183 build 603 APK")
    with zipfile.ZipFile(apk) as z:
        blob = z.read(base.BUNDLE)
    check(base.digest(blob) == base.BUNDLE_DIGEST, "Unexpected Metro client")
    e = Editor(blob)
    check(e.functions == 39339 and e.count == 91948, "Incorrect function/string table")
    check(e.text(42879) == "workspaces", "Missing workspace control")
    compile_helpers(e, hermesc, ROOT / "src/drawer.js")
    compile_helpers(e, hermesc, ROOT / "src/files.js")
    compile_helpers(e, hermesc, ROOT / "src/activity.js")
    activity_lines(e)
    no_archive(e)
    left_drawer_only(e)
    file_details(e)
    tabs(e)
    membership(e)
    device_note(e)
    tunnel_compat(e)
    identity(e, build)
    settings(e)
    output = e.link()
    table = Table(output)
    verify_brand(table)
    check(table.text(800) == base.NAME and table.body(8858) == bytes([FALSE, 0, 118, 0]), "Policy mismatch")
    report = {"product": base.NAME, "package": base.PACKAGE, "version": base.version_name(build),
              "sha256": base.digest(output), "baseBundle": base.digest(blob), "functions": table.functions,
              "patched": sorted(i for i in e.changed if i < e.functions), "helpers": e.helpers}
    return output, report


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--base", required=True, type=Path)
    p.add_argument("--hermesc", required=True, type=Path)
    p.add_argument("--output", required=True, type=Path)
    p.add_argument("--build", default=RELEASE_BUILD, type=int)
    args = p.parse_args()
    content, audit = build_bundle(args.base, args.hermesc, args.build)
    with args.output.open("xb") as out:
        out.write(content)
    print(json.dumps(audit, indent=2))
