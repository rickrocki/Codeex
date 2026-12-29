.class public final enum Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$Companion;,
        Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$WhenMappings;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

.field public static final enum CODE:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

.field public static final Companion:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$Companion;

.field public static final enum IMAGE:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

.field public static final enum LINK:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

.field public static final enum VIDEO:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;


# instance fields
.field private final attribute:Ljava/lang/String;


# direct methods
.method private static final synthetic $values()[Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;
    .locals 4

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->IMAGE:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->VIDEO:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 4
    .line 5
    sget-object v2, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->LINK:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 6
    .line 7
    sget-object v3, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->CODE:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 8
    .line 9
    filled-new-array {v0, v1, v2, v3}, [Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const-string v2, "image"

    .line 5
    .line 6
    const-string v3, "IMAGE"

    .line 7
    .line 8
    invoke-direct {v0, v3, v1, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->IMAGE:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 12
    .line 13
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    const-string v2, "video"

    .line 17
    .line 18
    const-string v3, "VIDEO"

    .line 19
    .line 20
    invoke-direct {v0, v3, v1, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 21
    .line 22
    .line 23
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->VIDEO:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 24
    .line 25
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 26
    .line 27
    const/4 v1, 0x2

    .line 28
    const-string v2, "link"

    .line 29
    .line 30
    const-string v3, "LINK"

    .line 31
    .line 32
    invoke-direct {v0, v3, v1, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 33
    .line 34
    .line 35
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->LINK:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 36
    .line 37
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 38
    .line 39
    const/4 v1, 0x3

    .line 40
    const-string v2, "code"

    .line 41
    .line 42
    const-string v3, "CODE"

    .line 43
    .line 44
    invoke-direct {v0, v3, v1, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 45
    .line 46
    .line 47
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->CODE:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 48
    .line 49
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->$values()[Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->$VALUES:[Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 54
    .line 55
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 60
    .line 61
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$Companion;

    .line 62
    .line 63
    const/4 v1, 0x0

    .line 64
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 65
    .line 66
    .line 67
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->Companion:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$Companion;

    .line 68
    .line 69
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;ILjava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->attribute:Ljava/lang/String;

    .line 5
    .line 6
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
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;
    .locals 1

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->$VALUES:[Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getAttribute()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->attribute:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final marginBottom(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)I
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    aget v0, v0, v1

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    if-eq v0, v1, :cond_3

    .line 14
    .line 15
    const/4 v1, 0x2

    .line 16
    if-eq v0, v1, :cond_2

    .line 17
    .line 18
    const/4 v1, 0x3

    .line 19
    if-eq v0, v1, :cond_1

    .line 20
    .line 21
    const/4 v1, 0x4

    .line 22
    if-ne v0, v1, :cond_0

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginBottom()F

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    :goto_0
    float-to-int p0, p0

    .line 33
    return p0

    .line 34
    :cond_0
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    const/4 p0, 0x0

    .line 38
    throw p0

    .line 39
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getMarginBottom()F

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    goto :goto_0

    .line 48
    :cond_2
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->getMarginBottom()F

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    goto :goto_0

    .line 57
    :cond_3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMarginBottom()F

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    goto :goto_0
.end method

.method public final marginTop(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)I
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    aget v0, v0, v1

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    if-eq v0, v1, :cond_3

    .line 14
    .line 15
    const/4 v1, 0x2

    .line 16
    if-eq v0, v1, :cond_2

    .line 17
    .line 18
    const/4 v1, 0x3

    .line 19
    if-eq v0, v1, :cond_1

    .line 20
    .line 21
    const/4 v1, 0x4

    .line 22
    if-ne v0, v1, :cond_0

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginTop()F

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    :goto_0
    float-to-int p0, p0

    .line 33
    return p0

    .line 34
    :cond_0
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    const/4 p0, 0x0

    .line 38
    throw p0

    .line 39
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getMarginTop()F

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    goto :goto_0

    .line 48
    :cond_2
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->getMarginTop()F

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    goto :goto_0

    .line 57
    :cond_3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMarginTop()F

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    goto :goto_0
.end method
