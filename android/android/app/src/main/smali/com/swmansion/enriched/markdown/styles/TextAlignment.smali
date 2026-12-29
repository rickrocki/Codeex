.class public final enum Lcom/swmansion/enriched/markdown/styles/TextAlignment;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/TextAlignment$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/swmansion/enriched/markdown/styles/TextAlignment;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/swmansion/enriched/markdown/styles/TextAlignment;

.field public static final enum AUTO:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

.field public static final enum CENTER:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/TextAlignment$Companion;

.field public static final enum JUSTIFY:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

.field public static final enum LEFT:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

.field public static final enum RIGHT:Lcom/swmansion/enriched/markdown/styles/TextAlignment;


# instance fields
.field private final layoutAlignment:Landroid/text/Layout$Alignment;

.field private final needsJustify:Z


# direct methods
.method private static final synthetic $values()[Lcom/swmansion/enriched/markdown/styles/TextAlignment;
    .locals 5

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->LEFT:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->CENTER:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 4
    .line 5
    sget-object v2, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->RIGHT:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 6
    .line 7
    sget-object v3, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->JUSTIFY:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 8
    .line 9
    sget-object v4, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->AUTO:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 10
    .line 11
    filled-new-array {v0, v1, v2, v3, v4}, [Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 7

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 2
    .line 3
    sget-object v1, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 4
    .line 5
    const-string v2, "LEFT"

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    invoke-direct {v0, v2, v3, v1, v3}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;-><init>(Ljava/lang/String;ILandroid/text/Layout$Alignment;Z)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->LEFT:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 12
    .line 13
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 14
    .line 15
    sget-object v2, Landroid/text/Layout$Alignment;->ALIGN_CENTER:Landroid/text/Layout$Alignment;

    .line 16
    .line 17
    const-string v4, "CENTER"

    .line 18
    .line 19
    const/4 v5, 0x1

    .line 20
    invoke-direct {v0, v4, v5, v2, v3}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;-><init>(Ljava/lang/String;ILandroid/text/Layout$Alignment;Z)V

    .line 21
    .line 22
    .line 23
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->CENTER:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 24
    .line 25
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 26
    .line 27
    const/4 v2, 0x2

    .line 28
    sget-object v4, Landroid/text/Layout$Alignment;->ALIGN_OPPOSITE:Landroid/text/Layout$Alignment;

    .line 29
    .line 30
    const-string v6, "RIGHT"

    .line 31
    .line 32
    invoke-direct {v0, v6, v2, v4, v3}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;-><init>(Ljava/lang/String;ILandroid/text/Layout$Alignment;Z)V

    .line 33
    .line 34
    .line 35
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->RIGHT:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 36
    .line 37
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 38
    .line 39
    const-string v2, "JUSTIFY"

    .line 40
    .line 41
    const/4 v4, 0x3

    .line 42
    invoke-direct {v0, v2, v4, v1, v5}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;-><init>(Ljava/lang/String;ILandroid/text/Layout$Alignment;Z)V

    .line 43
    .line 44
    .line 45
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->JUSTIFY:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 46
    .line 47
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 48
    .line 49
    const-string v2, "AUTO"

    .line 50
    .line 51
    const/4 v4, 0x4

    .line 52
    invoke-direct {v0, v2, v4, v1, v3}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;-><init>(Ljava/lang/String;ILandroid/text/Layout$Alignment;Z)V

    .line 53
    .line 54
    .line 55
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->AUTO:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 56
    .line 57
    invoke-static {}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->$values()[Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->$VALUES:[Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 62
    .line 63
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 68
    .line 69
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment$Companion;

    .line 70
    .line 71
    const/4 v1, 0x0

    .line 72
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/TextAlignment$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 73
    .line 74
    .line 75
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->Companion:Lcom/swmansion/enriched/markdown/styles/TextAlignment$Companion;

    .line 76
    .line 77
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;ILandroid/text/Layout$Alignment;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Layout$Alignment;",
            "Z)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->layoutAlignment:Landroid/text/Layout$Alignment;

    .line 5
    .line 6
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->needsJustify:Z

    .line 7
    .line 8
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
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/styles/TextAlignment;
    .locals 1

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/swmansion/enriched/markdown/styles/TextAlignment;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->$VALUES:[Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getLayoutAlignment()Landroid/text/Layout$Alignment;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->layoutAlignment:Landroid/text/Layout$Alignment;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNeedsAlignmentSpan()Z
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->CENTER:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 2
    .line 3
    if-eq p0, v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->RIGHT:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 6
    .line 7
    if-eq p0, v0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x1

    .line 12
    return p0
.end method

.method public final getNeedsJustify()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->needsJustify:Z

    .line 2
    .line 3
    return p0
.end method
