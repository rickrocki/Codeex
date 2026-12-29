.class public final Lcom/margelo/nitro/image/views/HybridNitroImageViewManager;
.super Lcom/facebook/react/uimanager/SimpleViewManager;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/SimpleViewManager<",
        "Landroid/view/View;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/uimanager/SimpleViewManager;-><init>()V

    .line 2
    .line 3
    .line 4
    const-class v0, Lkc2;

    .line 5
    .line 6
    const-class v1, Lcom/margelo/nitro/image/HybridImageView;

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Ljava/lang/Class;->isAssignableFrom(Ljava/lang/Class;)Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-super {p0}, Lcom/facebook/react/uimanager/ViewManager;->setupViewRecycling()V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method private final getHybridViewHolder(Landroid/view/View;)Ll81;
    .locals 0

    .line 1
    const p0, 0x7f090053

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    instance-of p1, p0, Ll81;

    .line 9
    .line 10
    if-eqz p1, :cond_0

    .line 11
    .line 12
    check-cast p0, Ll81;

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return-object p0
.end method


# virtual methods
.method public createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/image/HybridImageView;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/HybridImageView;-><init>(Landroid/content/Context;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageView;->getView()Landroid/view/View;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    new-instance v0, Ll81;

    .line 14
    .line 15
    invoke-direct {v0, p0}, Ll81;-><init>(Lcom/margelo/nitro/image/HybridImageView;)V

    .line 16
    .line 17
    .line 18
    const p0, 0x7f090053

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1, p0, v0}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    return-object p1
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "NitroImageView"

    .line 2
    .line 3
    return-object p0
.end method

.method public onDropViewInstance(Landroid/view/View;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/views/HybridNitroImageViewManager;->getHybridViewHolder(Landroid/view/View;)Ll81;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    iput-object v1, v0, Ll81;->b:Lcom/facebook/react/uimanager/StateWrapper;

    .line 12
    .line 13
    iget-object v0, v0, Ll81;->a:Lcom/margelo/nitro/image/HybridImageView;

    .line 14
    .line 15
    invoke-virtual {v0}, Lt91;->onDropView()V

    .line 16
    .line 17
    .line 18
    :cond_0
    invoke-super {p0, p1}, Lcom/facebook/react/uimanager/BaseViewManager;->onDropViewInstance(Landroid/view/View;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public prepareToRecycleView(Lcom/facebook/react/uimanager/ThemedReactContext;Landroid/view/View;)Landroid/view/View;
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
    invoke-super {p0, p1, p2}, Lcom/facebook/react/uimanager/BaseViewManager;->prepareToRecycleView(Lcom/facebook/react/uimanager/ThemedReactContext;Landroid/view/View;)Landroid/view/View;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    const/4 p2, 0x0

    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/views/HybridNitroImageViewManager;->getHybridViewHolder(Landroid/view/View;)Ll81;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    if-nez p0, :cond_1

    .line 19
    .line 20
    :cond_0
    return-object p2

    .line 21
    :cond_1
    iget-object p1, p0, Ll81;->a:Lcom/margelo/nitro/image/HybridImageView;

    .line 22
    .line 23
    iput-object p2, p0, Ll81;->b:Lcom/facebook/react/uimanager/StateWrapper;

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/margelo/nitro/image/HybridImageView;->prepareForRecycle()V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p1}, Lcom/margelo/nitro/image/HybridImageView;->getView()Landroid/view/View;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method

.method public updateState(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/views/HybridNitroImageViewManager;->getHybridViewHolder(Landroid/view/View;)Ll81;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    iget-object v1, v0, Ll81;->a:Lcom/margelo/nitro/image/HybridImageView;

    .line 17
    .line 18
    iget-object v2, v0, Ll81;->b:Lcom/facebook/react/uimanager/StateWrapper;

    .line 19
    .line 20
    invoke-virtual {v1}, Lt91;->beforeUpdate()V

    .line 21
    .line 22
    .line 23
    invoke-static {v1, p3, v2}, Lcom/margelo/nitro/image/views/HybridNitroImageViewStateUpdater;->updateViewProps(Lcom/margelo/nitro/image/HybridNitroImageViewSpec;Lcom/facebook/react/uimanager/StateWrapper;Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1}, Lt91;->afterUpdate()V

    .line 27
    .line 28
    .line 29
    iput-object p3, v0, Ll81;->b:Lcom/facebook/react/uimanager/StateWrapper;

    .line 30
    .line 31
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/ViewManager;->updateState(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    :cond_0
    const-string p0, "Couldn\'t find view "

    .line 37
    .line 38
    const-string p2, " in local views table!"

    .line 39
    .line 40
    invoke-static {p1, p2, p0}, Lw41;->j(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    const/4 p0, 0x0

    .line 44
    return-object p0
.end method
