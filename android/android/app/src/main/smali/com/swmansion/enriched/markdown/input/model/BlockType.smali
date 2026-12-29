.class public final enum Lcom/swmansion/enriched/markdown/input/model/BlockType;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field private static final ANCHORED:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ">;"
        }
    .end annotation
.end field

.field public static final Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

.field private static final HEADINGS:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ">;"
        }
    .end annotation
.end field

.field public static final enum HEADING_1:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field public static final enum HEADING_2:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field public static final enum HEADING_3:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field public static final enum HEADING_4:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field public static final enum HEADING_5:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field public static final enum HEADING_6:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field private static final LIST_ITEMS:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ">;"
        }
    .end annotation
.end field

.field public static final enum ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field public static final enum PARAGRAPH:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field public static final enum UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;


# direct methods
.method private static final synthetic $values()[Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 9

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->PARAGRAPH:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_1:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 4
    .line 5
    sget-object v2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_2:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 6
    .line 7
    sget-object v3, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_3:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 8
    .line 9
    sget-object v4, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_4:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 10
    .line 11
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_5:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 12
    .line 13
    sget-object v6, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_6:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 14
    .line 15
    sget-object v7, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 16
    .line 17
    sget-object v8, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 18
    .line 19
    filled-new-array/range {v0 .. v8}, [Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 10

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    const-string v1, "PARAGRAPH"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->PARAGRAPH:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 10
    .line 11
    new-instance v3, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 12
    .line 13
    const-string v0, "HEADING_1"

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    invoke-direct {v3, v0, v1}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v3, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_1:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 20
    .line 21
    new-instance v4, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 22
    .line 23
    const-string v0, "HEADING_2"

    .line 24
    .line 25
    const/4 v1, 0x2

    .line 26
    invoke-direct {v4, v0, v1}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v4, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_2:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 30
    .line 31
    new-instance v5, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 32
    .line 33
    const-string v0, "HEADING_3"

    .line 34
    .line 35
    const/4 v1, 0x3

    .line 36
    invoke-direct {v5, v0, v1}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v5, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_3:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 40
    .line 41
    new-instance v6, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 42
    .line 43
    const-string v0, "HEADING_4"

    .line 44
    .line 45
    const/4 v1, 0x4

    .line 46
    invoke-direct {v6, v0, v1}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    sput-object v6, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_4:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 50
    .line 51
    new-instance v7, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 52
    .line 53
    const-string v0, "HEADING_5"

    .line 54
    .line 55
    const/4 v1, 0x5

    .line 56
    invoke-direct {v7, v0, v1}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 57
    .line 58
    .line 59
    sput-object v7, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_5:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 60
    .line 61
    new-instance v8, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 62
    .line 63
    const-string v0, "HEADING_6"

    .line 64
    .line 65
    const/4 v1, 0x6

    .line 66
    invoke-direct {v8, v0, v1}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 67
    .line 68
    .line 69
    sput-object v8, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_6:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 70
    .line 71
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 72
    .line 73
    const-string v1, "UNORDERED_LIST_ITEM"

    .line 74
    .line 75
    const/4 v2, 0x7

    .line 76
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 77
    .line 78
    .line 79
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 80
    .line 81
    new-instance v1, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 82
    .line 83
    const-string v2, "ORDERED_LIST_ITEM"

    .line 84
    .line 85
    const/16 v9, 0x8

    .line 86
    .line 87
    invoke-direct {v1, v2, v9}, Lcom/swmansion/enriched/markdown/input/model/BlockType;-><init>(Ljava/lang/String;I)V

    .line 88
    .line 89
    .line 90
    sput-object v1, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 91
    .line 92
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/model/BlockType;->$values()[Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 93
    .line 94
    .line 95
    move-result-object v2

    .line 96
    sput-object v2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->$VALUES:[Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 97
    .line 98
    invoke-static {v2}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 99
    .line 100
    .line 101
    move-result-object v2

    .line 102
    sput-object v2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 103
    .line 104
    new-instance v2, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 105
    .line 106
    const/4 v9, 0x0

    .line 107
    invoke-direct {v2, v9}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 108
    .line 109
    .line 110
    sput-object v2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 111
    .line 112
    filled-new-array/range {v3 .. v8}, [Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 113
    .line 114
    .line 115
    move-result-object v2

    .line 116
    invoke-static {v2}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    sput-object v2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADINGS:Ljava/util/List;

    .line 121
    .line 122
    filled-new-array {v0, v1}, [Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    invoke-static {v0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->LIST_ITEMS:Ljava/util/Set;

    .line 131
    .line 132
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    invoke-static {v1, v0}, Lwk2;->i(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/LinkedHashSet;

    .line 137
    .line 138
    .line 139
    move-result-object v0

    .line 140
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ANCHORED:Ljava/util/Set;

    .line 141
    .line 142
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;I)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getANCHORED$cp()Ljava/util/Set;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ANCHORED:Ljava/util/Set;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getHEADINGS$cp()Ljava/util/List;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADINGS:Ljava/util/List;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLIST_ITEMS$cp()Ljava/util/Set;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->LIST_ITEMS:Ljava/util/Set;

    .line 2
    .line 3
    return-object v0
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
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 1

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->$VALUES:[Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 8
    .line 9
    return-object v0
.end method
