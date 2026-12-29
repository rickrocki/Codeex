.class public abstract enum Lcom/facebook/react/uimanager/style/LogicalEdge;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/LogicalEdge$ALL;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK_END;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK_START;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$BOTTOM;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$Companion;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$END;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$HORIZONTAL;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$LEFT;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$RIGHT;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$START;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$TOP;,
        Lcom/facebook/react/uimanager/style/LogicalEdge$VERTICAL;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/facebook/react/uimanager/style/LogicalEdge;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final Companion:Lcom/facebook/react/uimanager/style/LogicalEdge$Companion;

.field public static final enum END:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum START:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

.field public static final enum VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;


# direct methods
.method private static final synthetic $values()[Lcom/facebook/react/uimanager/style/LogicalEdge;
    .locals 12

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 4
    .line 5
    sget-object v2, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 6
    .line 7
    sget-object v3, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 8
    .line 9
    sget-object v4, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 10
    .line 11
    sget-object v5, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 12
    .line 13
    sget-object v6, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 14
    .line 15
    sget-object v7, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 16
    .line 17
    sget-object v8, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 18
    .line 19
    sget-object v9, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 20
    .line 21
    sget-object v10, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 22
    .line 23
    sget-object v11, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 24
    .line 25
    filled-new-array/range {v0 .. v11}, [Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$ALL;

    .line 2
    .line 3
    const-string v1, "ALL"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$ALL;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 10
    .line 11
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$LEFT;

    .line 12
    .line 13
    const-string v1, "LEFT"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$LEFT;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 20
    .line 21
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$RIGHT;

    .line 22
    .line 23
    const-string v1, "RIGHT"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$RIGHT;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 30
    .line 31
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$TOP;

    .line 32
    .line 33
    const-string v1, "TOP"

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$TOP;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 40
    .line 41
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$BOTTOM;

    .line 42
    .line 43
    const-string v1, "BOTTOM"

    .line 44
    .line 45
    const/4 v2, 0x4

    .line 46
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$BOTTOM;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 50
    .line 51
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$START;

    .line 52
    .line 53
    const-string v1, "START"

    .line 54
    .line 55
    const/4 v2, 0x5

    .line 56
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$START;-><init>(Ljava/lang/String;I)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 60
    .line 61
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$END;

    .line 62
    .line 63
    const-string v1, "END"

    .line 64
    .line 65
    const/4 v2, 0x6

    .line 66
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$END;-><init>(Ljava/lang/String;I)V

    .line 67
    .line 68
    .line 69
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 70
    .line 71
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$HORIZONTAL;

    .line 72
    .line 73
    const-string v1, "HORIZONTAL"

    .line 74
    .line 75
    const/4 v2, 0x7

    .line 76
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$HORIZONTAL;-><init>(Ljava/lang/String;I)V

    .line 77
    .line 78
    .line 79
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->HORIZONTAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 80
    .line 81
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$VERTICAL;

    .line 82
    .line 83
    const-string v1, "VERTICAL"

    .line 84
    .line 85
    const/16 v2, 0x8

    .line 86
    .line 87
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$VERTICAL;-><init>(Ljava/lang/String;I)V

    .line 88
    .line 89
    .line 90
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->VERTICAL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 91
    .line 92
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK_START;

    .line 93
    .line 94
    const-string v1, "BLOCK_START"

    .line 95
    .line 96
    const/16 v2, 0x9

    .line 97
    .line 98
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK_START;-><init>(Ljava/lang/String;I)V

    .line 99
    .line 100
    .line 101
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 102
    .line 103
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK_END;

    .line 104
    .line 105
    const-string v1, "BLOCK_END"

    .line 106
    .line 107
    const/16 v2, 0xa

    .line 108
    .line 109
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK_END;-><init>(Ljava/lang/String;I)V

    .line 110
    .line 111
    .line 112
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK_END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 113
    .line 114
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK;

    .line 115
    .line 116
    const-string v1, "BLOCK"

    .line 117
    .line 118
    const/16 v2, 0xb

    .line 119
    .line 120
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/LogicalEdge$BLOCK;-><init>(Ljava/lang/String;I)V

    .line 121
    .line 122
    .line 123
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->BLOCK:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 124
    .line 125
    invoke-static {}, Lcom/facebook/react/uimanager/style/LogicalEdge;->$values()[Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 126
    .line 127
    .line 128
    move-result-object v0

    .line 129
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->$VALUES:[Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 130
    .line 131
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 132
    .line 133
    .line 134
    move-result-object v0

    .line 135
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 136
    .line 137
    new-instance v0, Lcom/facebook/react/uimanager/style/LogicalEdge$Companion;

    .line 138
    .line 139
    const/4 v1, 0x0

    .line 140
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/style/LogicalEdge$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 141
    .line 142
    .line 143
    sput-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->Companion:Lcom/facebook/react/uimanager/style/LogicalEdge$Companion;

    .line 144
    .line 145
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;I)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 5
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/style/LogicalEdge;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final fromSpacingType(I)Lcom/facebook/react/uimanager/style/LogicalEdge;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->Companion:Lcom/facebook/react/uimanager/style/LogicalEdge$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/uimanager/style/LogicalEdge$Companion;->fromSpacingType(I)Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static getEntries()Lkotlin/enums/EnumEntries;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/enums/EnumEntries;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/facebook/react/uimanager/style/LogicalEdge;
    .locals 1

    .line 1
    const-class v0, Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/facebook/react/uimanager/style/LogicalEdge;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->$VALUES:[Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public abstract toSpacingType()I
.end method
