.class public final enum Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x4019
    name = "SpanType"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

.field public static final enum SUBSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

.field public static final enum SUPERSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;


# direct methods
.method private static final synthetic $values()[Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
    .locals 2

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->SUPERSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->SUBSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 4
    .line 5
    filled-new-array {v0, v1}, [Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 2
    .line 3
    const-string v1, "SUPERSCRIPT"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->SUPERSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 10
    .line 11
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 12
    .line 13
    const-string v1, "SUBSCRIPT"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->SUBSCRIPT:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 20
    .line 21
    invoke-static {}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->$values()[Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->$VALUES:[Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 26
    .line 27
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 32
    .line 33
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
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
    .locals 1

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;->$VALUES:[Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 8
    .line 9
    return-object v0
.end method
