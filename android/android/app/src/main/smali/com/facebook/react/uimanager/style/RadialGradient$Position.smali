.class public final Lcom/facebook/react/uimanager/style/RadialGradient$Position;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/style/RadialGradient;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Position"
.end annotation


# instance fields
.field private final bottom:Lcom/facebook/react/uimanager/LengthPercentage;

.field private final left:Lcom/facebook/react/uimanager/LengthPercentage;

.field private final right:Lcom/facebook/react/uimanager/LengthPercentage;

.field private final top:Lcom/facebook/react/uimanager/LengthPercentage;


# direct methods
.method public constructor <init>()V
    .locals 7

    .line 31
    const/16 v5, 0xf

    const/4 v6, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 27
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->top:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 28
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->left:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 29
    iput-object p3, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->right:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 30
    iput-object p4, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->bottom:Lcom/facebook/react/uimanager/LengthPercentage;

    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p6, :cond_0

    .line 5
    .line 6
    move-object p1, v0

    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    move-object p2, v0

    .line 12
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 13
    .line 14
    if-eqz p6, :cond_2

    .line 15
    .line 16
    move-object p3, v0

    .line 17
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 18
    .line 19
    if-eqz p5, :cond_3

    .line 20
    .line 21
    move-object p4, v0

    .line 22
    :cond_3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final getBottom()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->bottom:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLeft()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->left:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRight()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->right:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTop()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->top:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method
