.class public final Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "onChangeState"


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

.field private final linkDestination:Ljava/lang/String;

.field private final orderedListDepth:I

.field private final unorderedListDepth:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->Companion:Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IIZZZZZZLjava/lang/String;IZIZI)V
    .locals 0

    .line 1
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 5
    .line 6
    .line 7
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isBold:Z

    .line 8
    .line 9
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isItalic:Z

    .line 10
    .line 11
    iput-boolean p5, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isUnderline:Z

    .line 12
    .line 13
    iput-boolean p6, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isStrikethrough:Z

    .line 14
    .line 15
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isSpoiler:Z

    .line 16
    .line 17
    iput-boolean p8, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isLink:Z

    .line 18
    .line 19
    iput-object p9, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->linkDestination:Ljava/lang/String;

    .line 20
    .line 21
    iput p10, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->headingLevel:I

    .line 22
    .line 23
    iput-boolean p11, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isUnorderedList:Z

    .line 24
    .line 25
    iput p12, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->unorderedListDepth:I

    .line 26
    .line 27
    iput-boolean p13, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isOrderedList:Z

    .line 28
    .line 29
    iput p14, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->orderedListDepth:I

    .line 30
    .line 31
    return-void
.end method


# virtual methods
.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 5

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isBold:Z

    .line 10
    .line 11
    const-string v3, "isActive"

    .line 12
    .line 13
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 14
    .line 15
    .line 16
    const-string v2, "bold"

    .line 17
    .line 18
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 19
    .line 20
    .line 21
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isItalic:Z

    .line 26
    .line 27
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 28
    .line 29
    .line 30
    const-string v2, "italic"

    .line 31
    .line 32
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 33
    .line 34
    .line 35
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isUnderline:Z

    .line 40
    .line 41
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 42
    .line 43
    .line 44
    const-string v2, "underline"

    .line 45
    .line 46
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 47
    .line 48
    .line 49
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isStrikethrough:Z

    .line 54
    .line 55
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 56
    .line 57
    .line 58
    const-string v2, "strikethrough"

    .line 59
    .line 60
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 61
    .line 62
    .line 63
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isSpoiler:Z

    .line 68
    .line 69
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 70
    .line 71
    .line 72
    const-string v2, "spoiler"

    .line 73
    .line 74
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 75
    .line 76
    .line 77
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 78
    .line 79
    .line 80
    move-result-object v1

    .line 81
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isLink:Z

    .line 82
    .line 83
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 84
    .line 85
    .line 86
    const-string v2, "destination"

    .line 87
    .line 88
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->linkDestination:Ljava/lang/String;

    .line 89
    .line 90
    invoke-interface {v1, v2, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    const-string v2, "link"

    .line 94
    .line 95
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 96
    .line 97
    .line 98
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 99
    .line 100
    .line 101
    move-result-object v1

    .line 102
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->headingLevel:I

    .line 103
    .line 104
    if-lez v2, :cond_0

    .line 105
    .line 106
    const/4 v2, 0x1

    .line 107
    goto :goto_0

    .line 108
    :cond_0
    const/4 v2, 0x0

    .line 109
    :goto_0
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 110
    .line 111
    .line 112
    const-string v2, "level"

    .line 113
    .line 114
    iget v4, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->headingLevel:I

    .line 115
    .line 116
    invoke-interface {v1, v2, v4}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 117
    .line 118
    .line 119
    const-string v2, "heading"

    .line 120
    .line 121
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 122
    .line 123
    .line 124
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 125
    .line 126
    .line 127
    move-result-object v1

    .line 128
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isUnorderedList:Z

    .line 129
    .line 130
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 131
    .line 132
    .line 133
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->unorderedListDepth:I

    .line 134
    .line 135
    const-string v4, "depth"

    .line 136
    .line 137
    invoke-interface {v1, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 138
    .line 139
    .line 140
    const-string v2, "unorderedList"

    .line 141
    .line 142
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 143
    .line 144
    .line 145
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 146
    .line 147
    .line 148
    move-result-object v1

    .line 149
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->isOrderedList:Z

    .line 150
    .line 151
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 152
    .line 153
    .line 154
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/events/OnChangeStateEvent;->orderedListDepth:I

    .line 155
    .line 156
    invoke-interface {v1, v4, p0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 157
    .line 158
    .line 159
    const-string p0, "orderedList"

    .line 160
    .line 161
    invoke-interface {v0, p0, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 162
    .line 163
    .line 164
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "onChangeState"

    .line 2
    .line 3
    return-object p0
.end method
