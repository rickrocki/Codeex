.class public final synthetic Lva2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/widget/TextView$OnEditorActionListener;


# instance fields
.field public final synthetic a:Lcom/facebook/react/views/textinput/ReactEditText;

.field public final synthetic b:Lcom/facebook/react/uimanager/ThemedReactContext;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/views/textinput/ReactEditText;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lva2;->a:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 5
    .line 6
    iput-object p1, p0, Lva2;->b:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onEditorAction(Landroid/widget/TextView;ILandroid/view/KeyEvent;)Z
    .locals 1

    .line 1
    iget-object v0, p0, Lva2;->a:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 2
    .line 3
    iget-object p0, p0, Lva2;->b:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 4
    .line 5
    invoke-static {v0, p0, p1, p2, p3}, Lcom/facebook/react/views/textinput/ReactTextInputManager;->b(Lcom/facebook/react/views/textinput/ReactEditText;Lcom/facebook/react/uimanager/ThemedReactContext;Landroid/widget/TextView;ILandroid/view/KeyEvent;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method
