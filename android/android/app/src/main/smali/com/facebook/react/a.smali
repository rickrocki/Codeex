.class public final synthetic Lcom/facebook/react/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/facebook/react/ReactInstanceManager;

.field public final synthetic X:Lcom/facebook/react/ReactInstanceManager$ReactContextInitParams;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/ReactInstanceManager;Lcom/facebook/react/ReactInstanceManager$ReactContextInitParams;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/a;->W:Lcom/facebook/react/ReactInstanceManager;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/facebook/react/a;->X:Lcom/facebook/react/ReactInstanceManager$ReactContextInitParams;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/a;->W:Lcom/facebook/react/ReactInstanceManager;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/facebook/react/a;->X:Lcom/facebook/react/ReactInstanceManager$ReactContextInitParams;

    .line 4
    .line 5
    invoke-static {v0, p0}, Lcom/facebook/react/ReactInstanceManager;->c(Lcom/facebook/react/ReactInstanceManager;Lcom/facebook/react/ReactInstanceManager$ReactContextInitParams;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
