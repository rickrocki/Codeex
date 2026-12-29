.class public final Lcom/facebook/react/views/text/internal/span/SetSpanOperation;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/internal/span/SetSpanOperation$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/views/text/internal/span/SetSpanOperation$Companion;

.field public static final SPAN_MAX_PRIORITY:I = 0xff

.field private static final TAG:Ljava/lang/String; = "SetSpanOperation"


# instance fields
.field private final end:I

.field private final start:I

.field public final what:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->Companion:Lcom/facebook/react/views/text/internal/span/SetSpanOperation$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IILjava/lang/Object;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->start:I

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->end:I

    .line 10
    .line 11
    iput-object p3, p0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->what:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final execute(Landroid/text/SpannableStringBuilder;I)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-ltz p2, :cond_2

    .line 5
    .line 6
    iget v0, p0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->start:I

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const/16 v0, 0x12

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    const/16 v0, 0x22

    .line 14
    .line 15
    :goto_0
    rsub-int p2, p2, 0xff

    .line 16
    .line 17
    if-gez p2, :cond_1

    .line 18
    .line 19
    const-string v1, "SetSpanOperation"

    .line 20
    .line 21
    const-string v2, "Text tree size exceeded the limit, styling may become unpredictable"

    .line 22
    .line 23
    invoke-static {v1, v2}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    :cond_1
    const/4 v1, 0x0

    .line 27
    invoke-static {p2, v1}, Ljava/lang/Math;->max(II)I

    .line 28
    .line 29
    .line 30
    move-result p2

    .line 31
    const v1, -0xff0001

    .line 32
    .line 33
    .line 34
    and-int/2addr v0, v1

    .line 35
    shl-int/lit8 p2, p2, 0x10

    .line 36
    .line 37
    const/high16 v1, 0xff0000

    .line 38
    .line 39
    and-int/2addr p2, v1

    .line 40
    or-int/2addr v0, p2

    .line 41
    iget-object p2, p0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->what:Ljava/lang/Object;

    .line 42
    .line 43
    iget v1, p0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->start:I

    .line 44
    .line 45
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->end:I

    .line 46
    .line 47
    invoke-virtual {p1, p2, v1, p0, v0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 48
    .line 49
    .line 50
    return-void

    .line 51
    :cond_2
    const-string p0, "Check failed."

    .line 52
    .line 53
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-void
.end method
