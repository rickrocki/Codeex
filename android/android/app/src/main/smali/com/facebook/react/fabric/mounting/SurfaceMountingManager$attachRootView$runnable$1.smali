.class public final Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;
.super Lcom/facebook/react/bridge/GuardedRunnable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->attachRootView(Landroid/view/View;Lcom/facebook/react/uimanager/ThemedReactContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $rootView:Landroid/view/View;

.field final synthetic this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;


# direct methods
.method public constructor <init>(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;Landroid/view/View;Lcom/facebook/react/uimanager/ThemedReactContext;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->$rootView:Landroid/view/View;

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
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->$rootView:Landroid/view/View;

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 17
    .line 18
    invoke-virtual {v1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getSurfaceId()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-ne v0, v1, :cond_1

    .line 23
    .line 24
    invoke-static {}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->access$getTAG$cp()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    new-instance v1, Lcom/facebook/react/uimanager/IllegalViewOperationException;

    .line 29
    .line 30
    iget-object v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 31
    .line 32
    invoke-virtual {v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getSurfaceId()I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    const-string v3, "Race condition in addRootView detected. Trying to set an id of ["

    .line 37
    .line 38
    const-string v4, "] on the RootView, but that id has already been set. "

    .line 39
    .line 40
    invoke-static {v3, v2, v4}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    invoke-direct {v1, v2}, Lcom/facebook/react/uimanager/IllegalViewOperationException;-><init>(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    invoke-static {v0, v1}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->$rootView:Landroid/view/View;

    .line 52
    .line 53
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    const/4 v1, -0x1

    .line 58
    if-eq v0, v1, :cond_2

    .line 59
    .line 60
    invoke-static {}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->access$getTAG$cp()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    iget-object v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->$rootView:Landroid/view/View;

    .line 65
    .line 66
    invoke-virtual {v1}, Landroid/view/View;->getId()I

    .line 67
    .line 68
    .line 69
    move-result v1

    .line 70
    iget-object v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 71
    .line 72
    invoke-virtual {v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getSurfaceId()I

    .line 73
    .line 74
    .line 75
    move-result v2

    .line 76
    const-string v3, "] new tag: ["

    .line 77
    .line 78
    const-string v4, "]"

    .line 79
    .line 80
    const-string v5, "Trying to add RootTag to RootView that already has a tag: existing tag: ["

    .line 81
    .line 82
    invoke-static {v5, v3, v1, v2, v4}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v1

    .line 86
    invoke-static {v0, v1}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    invoke-static {}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->access$getTAG$cp()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    new-instance v1, Lcom/facebook/react/uimanager/IllegalViewOperationException;

    .line 94
    .line 95
    const-string v2, "Trying to add a root view with an explicit id already set. React Native uses the id field to track react tags and will overwrite this field. If that is fine, explicitly overwrite the id field to View.NO_ID before calling addRootView."

    .line 96
    .line 97
    invoke-direct {v1, v2}, Lcom/facebook/react/uimanager/IllegalViewOperationException;-><init>(Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    invoke-static {v0, v1}, Lcom/facebook/react/bridge/ReactSoftExceptionLogger;->logSoftException(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 101
    .line 102
    .line 103
    :cond_2
    :goto_0
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->$rootView:Landroid/view/View;

    .line 104
    .line 105
    iget-object v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 106
    .line 107
    invoke-virtual {v1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getSurfaceId()I

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    invoke-virtual {v0, v1}, Landroid/view/View;->setId(I)V

    .line 112
    .line 113
    .line 114
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->$rootView:Landroid/view/View;

    .line 115
    .line 116
    instance-of v1, v0, Lcom/facebook/react/uimanager/ReactRoot;

    .line 117
    .line 118
    if-eqz v1, :cond_3

    .line 119
    .line 120
    check-cast v0, Lcom/facebook/react/uimanager/ReactRoot;

    .line 121
    .line 122
    iget-object v1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 123
    .line 124
    invoke-virtual {v1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getSurfaceId()I

    .line 125
    .line 126
    .line 127
    move-result v1

    .line 128
    invoke-interface {v0, v1}, Lcom/facebook/react/uimanager/ReactRoot;->setRootViewTag(I)V

    .line 129
    .line 130
    .line 131
    :cond_3
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 132
    .line 133
    invoke-static {v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->access$executeMountItemsOnViewAttach(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;)V

    .line 134
    .line 135
    .line 136
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$attachRootView$runnable$1;->this$0:Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 137
    .line 138
    const/4 v0, 0x1

    .line 139
    invoke-static {p0, v0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->access$setRootViewAttached$p(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;Z)V

    .line 140
    .line 141
    .line 142
    return-void
.end method
