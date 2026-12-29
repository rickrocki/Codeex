.class public final synthetic Lrw2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/ThemeRevealModule;

.field public final synthetic X:F

.field public final synthetic Y:F

.field public final synthetic Z:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/ThemeRevealModule;FFLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lrw2;->W:Lcom/dsh/mobile/ThemeRevealModule;

    .line 5
    .line 6
    iput p2, p0, Lrw2;->X:F

    .line 7
    .line 8
    iput p3, p0, Lrw2;->Y:F

    .line 9
    .line 10
    iput-object p4, p0, Lrw2;->Z:Lcom/facebook/react/bridge/Promise;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget v0, p0, Lrw2;->Y:F

    .line 2
    .line 3
    iget-object v1, p0, Lrw2;->Z:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v2, p0, Lrw2;->W:Lcom/dsh/mobile/ThemeRevealModule;

    .line 6
    .line 7
    iget p0, p0, Lrw2;->X:F

    .line 8
    .line 9
    invoke-static {v2, p0, v0, v1}, Lcom/dsh/mobile/ThemeRevealModule;->c(Lcom/dsh/mobile/ThemeRevealModule;FFLcom/facebook/react/bridge/Promise;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
