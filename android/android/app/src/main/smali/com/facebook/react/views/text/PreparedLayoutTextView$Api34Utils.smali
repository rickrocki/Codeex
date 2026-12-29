.class final Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/PreparedLayoutTextView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Api34Utils"
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;

.field private static highlightPaints:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "+",
            "Landroid/graphics/Paint;",
            ">;"
        }
    .end annotation
.end field

.field private static highlightPaths:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "+",
            "Landroid/graphics/Path;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->INSTANCE:Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final draw(Landroid/text/Layout;Landroid/graphics/Canvas;Landroid/graphics/Path;Landroid/graphics/Paint;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    if-eqz p3, :cond_1

    .line 8
    .line 9
    sget-object p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->highlightPaths:Ljava/util/List;

    .line 10
    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    new-instance p0, Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 16
    .line 17
    .line 18
    sput-object p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->highlightPaths:Ljava/util/List;

    .line 19
    .line 20
    :cond_0
    sget-object p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->highlightPaints:Ljava/util/List;

    .line 21
    .line 22
    if-nez p0, :cond_1

    .line 23
    .line 24
    new-instance p0, Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 27
    .line 28
    .line 29
    sput-object p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->highlightPaints:Ljava/util/List;

    .line 30
    .line 31
    :cond_1
    sget-object v2, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->highlightPaths:Ljava/util/List;

    .line 32
    .line 33
    sget-object v3, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->highlightPaints:Ljava/util/List;

    .line 34
    .line 35
    move-object v0, p1

    .line 36
    move-object v1, p2

    .line 37
    move-object v4, p3

    .line 38
    move-object v5, p4

    .line 39
    invoke-static/range {v0 .. v5}, Lg6;->k(Landroid/text/Layout;Landroid/graphics/Canvas;Ljava/util/List;Ljava/util/List;Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 40
    .line 41
    .line 42
    return-void
.end method
