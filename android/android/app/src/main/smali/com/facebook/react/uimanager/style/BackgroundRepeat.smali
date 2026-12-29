.class public final Lcom/facebook/react/uimanager/style/BackgroundRepeat;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/BackgroundRepeat$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/style/BackgroundRepeat$Companion;


# instance fields
.field private final x:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

.field private final y:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/BackgroundRepeat$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/style/BackgroundRepeat$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->Companion:Lcom/facebook/react/uimanager/style/BackgroundRepeat$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->x:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->y:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final getX()Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->x:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getY()Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BackgroundRepeat;->y:Lcom/facebook/react/uimanager/style/BackgroundRepeatKeyword;

    .line 2
    .line 3
    return-object p0
.end method
