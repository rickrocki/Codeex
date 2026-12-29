.class final Lcom/swmansion/reanimated/css/ShadowColorAccess;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/reanimated/css/ColorAccess;


# static fields
.field public static final INSTANCE:Lcom/swmansion/reanimated/css/ShadowColorAccess;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/reanimated/css/ShadowColorAccess;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/reanimated/css/ShadowColorAccess;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/reanimated/css/ShadowColorAccess;->INSTANCE:Lcom/swmansion/reanimated/css/ShadowColorAccess;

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
.method public read(Landroid/view/View;)Ljava/lang/Integer;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Ljk;->d(Landroid/view/View;)I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public write(Landroid/view/View;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1, p2}, Ljk;->t(Landroid/view/View;I)V

    .line 5
    .line 6
    .line 7
    invoke-static {p1, p2}, Lv0;->A(Landroid/view/View;I)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
