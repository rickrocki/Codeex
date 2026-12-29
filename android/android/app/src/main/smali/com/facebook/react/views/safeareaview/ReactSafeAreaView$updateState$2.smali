.class public final Lcom/facebook/react/views/safeareaview/ReactSafeAreaView$updateState$2;
.super Lcom/facebook/react/bridge/GuardedRunnable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;->updateState(Lhf1;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $insets:Lhf1;

.field final synthetic this$0:Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;


# direct methods
.method public constructor <init>(Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;Lhf1;Lcom/facebook/react/uimanager/ThemedReactContext;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView$updateState$2;->this$0:Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView$updateState$2;->$insets:Lhf1;

    .line 4
    .line 5
    invoke-direct {p0, p3}, Lcom/facebook/react/bridge/GuardedRunnable;-><init>(Lcom/facebook/react/bridge/ReactContext;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public runGuarded()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView$updateState$2;->this$0:Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;->getReactContext()Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ThemedReactContext;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    const-class v1, Lcom/facebook/react/uimanager/UIManagerModule;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReactContext;->getNativeModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/NativeModule;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    move-object v1, v0

    .line 18
    check-cast v1, Lcom/facebook/react/uimanager/UIManagerModule;

    .line 19
    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    iget-object v0, p0, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView$updateState$2;->this$0:Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;

    .line 23
    .line 24
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    iget-object p0, p0, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView$updateState$2;->$insets:Lhf1;

    .line 29
    .line 30
    iget v3, p0, Lhf1;->b:I

    .line 31
    .line 32
    iget v4, p0, Lhf1;->a:I

    .line 33
    .line 34
    iget v5, p0, Lhf1;->d:I

    .line 35
    .line 36
    iget v6, p0, Lhf1;->c:I

    .line 37
    .line 38
    invoke-virtual/range {v1 .. v6}, Lcom/facebook/react/uimanager/UIManagerModule;->updateInsetsPadding(IIIII)V

    .line 39
    .line 40
    .line 41
    :cond_0
    return-void
.end method
