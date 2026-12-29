.class public final Lcom/facebook/react/uimanager/style/BackgroundPosition;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/BackgroundPosition$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/style/BackgroundPosition$Companion;


# instance fields
.field private final bottom:Lcom/facebook/react/uimanager/LengthPercentage;

.field private final left:Lcom/facebook/react/uimanager/LengthPercentage;

.field private final right:Lcom/facebook/react/uimanager/LengthPercentage;

.field private final top:Lcom/facebook/react/uimanager/LengthPercentage;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/BackgroundPosition$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/style/BackgroundPosition$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->Companion:Lcom/facebook/react/uimanager/style/BackgroundPosition$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->top:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->left:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->right:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 9
    .line 10
    iput-object p4, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->bottom:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final getBottom()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->bottom:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLeft()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->left:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRight()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->right:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTop()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BackgroundPosition;->top:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method
