.class public final enum Lcom/swmansion/enriched/markdown/input/model/StyleType;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/swmansion/enriched/markdown/input/model/StyleType;

.field public static final enum BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

.field public static final enum ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

.field public static final enum LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

.field public static final enum SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

.field public static final enum STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

.field public static final enum UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;


# direct methods
.method private static final synthetic $values()[Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 6

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 4
    .line 5
    sget-object v2, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 6
    .line 7
    sget-object v3, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 8
    .line 9
    sget-object v4, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 10
    .line 11
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 12
    .line 13
    filled-new-array/range {v0 .. v5}, [Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    const-string v1, "BOLD"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/StyleType;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 10
    .line 11
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 12
    .line 13
    const-string v1, "ITALIC"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/StyleType;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 20
    .line 21
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 22
    .line 23
    const-string v1, "UNDERLINE"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/StyleType;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 30
    .line 31
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 32
    .line 33
    const-string v1, "STRIKETHROUGH"

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/StyleType;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 40
    .line 41
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 42
    .line 43
    const-string v1, "LINK"

    .line 44
    .line 45
    const/4 v2, 0x4

    .line 46
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/StyleType;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 50
    .line 51
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 52
    .line 53
    const-string v1, "SPOILER"

    .line 54
    .line 55
    const/4 v2, 0x5

    .line 56
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/model/StyleType;-><init>(Ljava/lang/String;I)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 60
    .line 61
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/model/StyleType;->$values()[Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->$VALUES:[Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 66
    .line 67
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    sput-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 72
    .line 73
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

.method public static getEntries()Lkotlin/enums/EnumEntries;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/enums/EnumEntries;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 1

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->$VALUES:[Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 8
    .line 9
    return-object v0
.end method
