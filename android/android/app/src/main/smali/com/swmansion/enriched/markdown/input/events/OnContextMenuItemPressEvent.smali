.class public final Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "onContextMenuItemPress"


# instance fields
.field private final headingLevel:I

.field private final isBold:Z

.field private final isItalic:Z

.field private final isLink:Z

.field private final isOrderedList:Z

.field private final isSpoiler:Z

.field private final isStrikethrough:Z

.field private final isUnderline:Z

.field private final isUnorderedList:Z

.field private final itemText:Ljava/lang/String;

.field private final linkDestination:Ljava/lang/String;

.field private final orderedListDepth:I

.field private final selectedText:Ljava/lang/String;

.field private final selectionEnd:I

.field private final selectionStart:I

.field private final unorderedListDepth:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->Companion:Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IILjava/lang/String;Ljava/lang/String;IIZZZZZZLjava/lang/String;IZIZI)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct/range {p0 .. p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 11
    .line 12
    .line 13
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->itemText:Ljava/lang/String;

    .line 14
    .line 15
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->selectedText:Ljava/lang/String;

    .line 16
    .line 17
    iput p5, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->selectionStart:I

    .line 18
    .line 19
    iput p6, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->selectionEnd:I

    .line 20
    .line 21
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isBold:Z

    .line 22
    .line 23
    iput-boolean p8, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isItalic:Z

    .line 24
    .line 25
    iput-boolean p9, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isUnderline:Z

    .line 26
    .line 27
    iput-boolean p10, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isStrikethrough:Z

    .line 28
    .line 29
    iput-boolean p11, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isSpoiler:Z

    .line 30
    .line 31
    iput-boolean p12, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isLink:Z

    .line 32
    .line 33
    iput-object p13, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->linkDestination:Ljava/lang/String;

    .line 34
    .line 35
    iput p14, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->headingLevel:I

    .line 36
    .line 37
    iput-boolean p15, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isUnorderedList:Z

    .line 38
    .line 39
    move/from16 p1, p16

    .line 40
    .line 41
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->unorderedListDepth:I

    .line 42
    .line 43
    move/from16 p1, p17

    .line 44
    .line 45
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isOrderedList:Z

    .line 46
    .line 47
    move/from16 p1, p18

    .line 48
    .line 49
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->orderedListDepth:I

    .line 50
    .line 51
    return-void
.end method

.method private static final getEventData$linkEntry(ZLjava/lang/String;)Lcom/facebook/react/bridge/WritableMap;
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "isActive"

    .line 6
    .line 7
    invoke-interface {v0, v1, p0}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 8
    .line 9
    .line 10
    const-string p0, "destination"

    .line 11
    .line 12
    invoke-interface {v0, p0, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method

.method private static final getEventData$styleEntry(Z)Lcom/facebook/react/bridge/WritableMap;
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "isActive"

    .line 6
    .line 7
    invoke-interface {v0, v1, p0}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 8
    .line 9
    .line 10
    return-object v0
.end method


# virtual methods
.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 6

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "itemText"

    .line 6
    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->itemText:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    const-string v1, "selectedText"

    .line 13
    .line 14
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->selectedText:Ljava/lang/String;

    .line 15
    .line 16
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string v1, "selectionStart"

    .line 20
    .line 21
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->selectionStart:I

    .line 22
    .line 23
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 24
    .line 25
    .line 26
    const-string v1, "selectionEnd"

    .line 27
    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->selectionEnd:I

    .line 29
    .line 30
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 31
    .line 32
    .line 33
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isBold:Z

    .line 38
    .line 39
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->getEventData$styleEntry(Z)Lcom/facebook/react/bridge/WritableMap;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    const-string v3, "bold"

    .line 44
    .line 45
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 46
    .line 47
    .line 48
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isItalic:Z

    .line 49
    .line 50
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->getEventData$styleEntry(Z)Lcom/facebook/react/bridge/WritableMap;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    const-string v3, "italic"

    .line 55
    .line 56
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 57
    .line 58
    .line 59
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isUnderline:Z

    .line 60
    .line 61
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->getEventData$styleEntry(Z)Lcom/facebook/react/bridge/WritableMap;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    const-string v3, "underline"

    .line 66
    .line 67
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 68
    .line 69
    .line 70
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isStrikethrough:Z

    .line 71
    .line 72
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->getEventData$styleEntry(Z)Lcom/facebook/react/bridge/WritableMap;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    const-string v3, "strikethrough"

    .line 77
    .line 78
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 79
    .line 80
    .line 81
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isSpoiler:Z

    .line 82
    .line 83
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->getEventData$styleEntry(Z)Lcom/facebook/react/bridge/WritableMap;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    const-string v3, "spoiler"

    .line 88
    .line 89
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 90
    .line 91
    .line 92
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isLink:Z

    .line 93
    .line 94
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->linkDestination:Ljava/lang/String;

    .line 95
    .line 96
    invoke-static {v2, v3}, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->getEventData$linkEntry(ZLjava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 97
    .line 98
    .line 99
    move-result-object v2

    .line 100
    const-string v3, "link"

    .line 101
    .line 102
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 103
    .line 104
    .line 105
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 106
    .line 107
    .line 108
    move-result-object v2

    .line 109
    iget v3, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->headingLevel:I

    .line 110
    .line 111
    if-lez v3, :cond_0

    .line 112
    .line 113
    const/4 v3, 0x1

    .line 114
    goto :goto_0

    .line 115
    :cond_0
    const/4 v3, 0x0

    .line 116
    :goto_0
    const-string v4, "isActive"

    .line 117
    .line 118
    invoke-interface {v2, v4, v3}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 119
    .line 120
    .line 121
    const-string v3, "level"

    .line 122
    .line 123
    iget v5, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->headingLevel:I

    .line 124
    .line 125
    invoke-interface {v2, v3, v5}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 126
    .line 127
    .line 128
    const-string v3, "heading"

    .line 129
    .line 130
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 131
    .line 132
    .line 133
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 134
    .line 135
    .line 136
    move-result-object v2

    .line 137
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isUnorderedList:Z

    .line 138
    .line 139
    invoke-interface {v2, v4, v3}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 140
    .line 141
    .line 142
    iget v3, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->unorderedListDepth:I

    .line 143
    .line 144
    const-string v5, "depth"

    .line 145
    .line 146
    invoke-interface {v2, v5, v3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 147
    .line 148
    .line 149
    const-string v3, "unorderedList"

    .line 150
    .line 151
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 152
    .line 153
    .line 154
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 155
    .line 156
    .line 157
    move-result-object v2

    .line 158
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->isOrderedList:Z

    .line 159
    .line 160
    invoke-interface {v2, v4, v3}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 161
    .line 162
    .line 163
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/events/OnContextMenuItemPressEvent;->orderedListDepth:I

    .line 164
    .line 165
    invoke-interface {v2, v5, p0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 166
    .line 167
    .line 168
    const-string p0, "orderedList"

    .line 169
    .line 170
    invoke-interface {v1, p0, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 171
    .line 172
    .line 173
    const-string p0, "styleState"

    .line 174
    .line 175
    invoke-interface {v0, p0, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 176
    .line 177
    .line 178
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "onContextMenuItemPress"

    .line 2
    .line 3
    return-object p0
.end method
