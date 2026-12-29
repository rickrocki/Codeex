.class public abstract Ldp0;
.super Lt0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final DEFAULT_CLASS_NAME:Ljava/lang/String; = "android.view.View"

.field public static final HOST_ID:I = -0x1

.field public static final INVALID_ID:I = -0x80000000

.field private static final INVALID_PARENT_BOUNDS:Landroid/graphics/Rect;

.field private static final NODE_ADAPTER:Lku0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lku0;"
        }
    .end annotation
.end field

.field private static final SPARSE_VALUES_ADAPTER:Llu0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Llu0;"
        }
    .end annotation
.end field


# instance fields
.field mAccessibilityFocusedVirtualViewId:I

.field private final mHost:Landroid/view/View;

.field private mHoveredVirtualViewId:I

.field mKeyboardFocusedVirtualViewId:I

.field private final mManager:Landroid/view/accessibility/AccessibilityManager;

.field private mNodeProvider:Lcp0;

.field private final mTempGlobalRect:[I

.field private final mTempParentRect:Landroid/graphics/Rect;

.field private final mTempScreenRect:Landroid/graphics/Rect;

.field private final mTempVisibleRect:Landroid/graphics/Rect;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Landroid/graphics/Rect;

    .line 2
    .line 3
    const v1, 0x7fffffff

    .line 4
    .line 5
    .line 6
    const/high16 v2, -0x80000000

    .line 7
    .line 8
    invoke-direct {v0, v1, v1, v2, v2}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Ldp0;->INVALID_PARENT_BOUNDS:Landroid/graphics/Rect;

    .line 12
    .line 13
    new-instance v0, Lew1;

    .line 14
    .line 15
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 16
    .line 17
    .line 18
    sput-object v0, Ldp0;->NODE_ADAPTER:Lku0;

    .line 19
    .line 20
    new-instance v0, Lfw1;

    .line 21
    .line 22
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 23
    .line 24
    .line 25
    sput-object v0, Ldp0;->SPARSE_VALUES_ADAPTER:Llu0;

    .line 26
    .line 27
    return-void
.end method

.method public constructor <init>(Landroid/view/View;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Lt0;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/graphics/Rect;

    .line 5
    .line 6
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 10
    .line 11
    new-instance v0, Landroid/graphics/Rect;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Ldp0;->mTempParentRect:Landroid/graphics/Rect;

    .line 17
    .line 18
    new-instance v0, Landroid/graphics/Rect;

    .line 19
    .line 20
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Ldp0;->mTempVisibleRect:Landroid/graphics/Rect;

    .line 24
    .line 25
    const/4 v0, 0x2

    .line 26
    new-array v0, v0, [I

    .line 27
    .line 28
    iput-object v0, p0, Ldp0;->mTempGlobalRect:[I

    .line 29
    .line 30
    const/high16 v0, -0x80000000

    .line 31
    .line 32
    iput v0, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 33
    .line 34
    iput v0, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 35
    .line 36
    iput v0, p0, Ldp0;->mHoveredVirtualViewId:I

    .line 37
    .line 38
    iput-object p1, p0, Ldp0;->mHost:Landroid/view/View;

    .line 39
    .line 40
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    const-string v1, "accessibility"

    .line 45
    .line 46
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    check-cast v0, Landroid/view/accessibility/AccessibilityManager;

    .line 51
    .line 52
    iput-object v0, p0, Ldp0;->mManager:Landroid/view/accessibility/AccessibilityManager;

    .line 53
    .line 54
    const/4 p0, 0x1

    .line 55
    invoke-virtual {p1, p0}, Landroid/view/View;->setFocusable(Z)V

    .line 56
    .line 57
    .line 58
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 59
    .line 60
    invoke-virtual {p1}, Landroid/view/View;->getImportantForAccessibility()I

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    if-nez v0, :cond_0

    .line 65
    .line 66
    invoke-virtual {p1, p0}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 67
    .line 68
    .line 69
    :cond_0
    return-void
.end method


# virtual methods
.method public final a(II)Landroid/view/accessibility/AccessibilityEvent;
    .locals 3

    .line 1
    const/4 v0, -0x1

    .line 2
    if-eq p1, v0, :cond_1

    .line 3
    .line 4
    invoke-static {p2}, Landroid/view/accessibility/AccessibilityEvent;->obtain(I)Landroid/view/accessibility/AccessibilityEvent;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    invoke-virtual {p0, p1}, Ldp0;->obtainAccessibilityNodeInfo(I)Lg1;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {p2}, Landroid/view/accessibility/AccessibilityRecord;->getText()Ljava/util/List;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {v0}, Lg1;->h()Ljava/lang/CharSequence;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    invoke-interface {v1, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    iget-object v0, v0, Lg1;->a:Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 24
    .line 25
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->getContentDescription()Ljava/lang/CharSequence;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {p2, v1}, Landroid/view/accessibility/AccessibilityRecord;->setContentDescription(Ljava/lang/CharSequence;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->isScrollable()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    invoke-virtual {p2, v1}, Landroid/view/accessibility/AccessibilityRecord;->setScrollable(Z)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->isPassword()Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    invoke-virtual {p2, v1}, Landroid/view/accessibility/AccessibilityRecord;->setPassword(Z)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->isEnabled()Z

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    invoke-virtual {p2, v1}, Landroid/view/accessibility/AccessibilityRecord;->setEnabled(Z)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->isChecked()Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    invoke-virtual {p2, v1}, Landroid/view/accessibility/AccessibilityRecord;->setChecked(Z)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p0, p1, p2}, Ldp0;->onPopulateEventForVirtualView(ILandroid/view/accessibility/AccessibilityEvent;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {p2}, Landroid/view/accessibility/AccessibilityRecord;->getText()Ljava/util/List;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    if-eqz v1, :cond_0

    .line 72
    .line 73
    invoke-virtual {p2}, Landroid/view/accessibility/AccessibilityRecord;->getContentDescription()Ljava/lang/CharSequence;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    if-nez v1, :cond_0

    .line 78
    .line 79
    const-string p0, "Callbacks must add text or a content description in populateEventForVirtualViewId()"

    .line 80
    .line 81
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    const/4 p0, 0x0

    .line 85
    return-object p0

    .line 86
    :cond_0
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->getClassName()Ljava/lang/CharSequence;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    invoke-virtual {p2, v0}, Landroid/view/accessibility/AccessibilityRecord;->setClassName(Ljava/lang/CharSequence;)V

    .line 91
    .line 92
    .line 93
    iget-object v0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 94
    .line 95
    invoke-virtual {p2, v0, p1}, Landroid/view/accessibility/AccessibilityRecord;->setSource(Landroid/view/View;I)V

    .line 96
    .line 97
    .line 98
    iget-object p0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 99
    .line 100
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object p0

    .line 108
    invoke-virtual {p2, p0}, Landroid/view/accessibility/AccessibilityEvent;->setPackageName(Ljava/lang/CharSequence;)V

    .line 109
    .line 110
    .line 111
    return-object p2

    .line 112
    :cond_1
    invoke-static {p2}, Landroid/view/accessibility/AccessibilityEvent;->obtain(I)Landroid/view/accessibility/AccessibilityEvent;

    .line 113
    .line 114
    .line 115
    move-result-object p1

    .line 116
    iget-object p0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 117
    .line 118
    invoke-virtual {p0, p1}, Landroid/view/View;->onInitializeAccessibilityEvent(Landroid/view/accessibility/AccessibilityEvent;)V

    .line 119
    .line 120
    .line 121
    return-object p1
.end method

.method public final b(I)Lg1;
    .locals 7

    .line 1
    invoke-static {}, Landroid/view/accessibility/AccessibilityNodeInfo;->obtain()Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    new-instance v1, Lg1;

    .line 6
    .line 7
    invoke-direct {v1, v0}, Lg1;-><init>(Landroid/view/accessibility/AccessibilityNodeInfo;)V

    .line 8
    .line 9
    .line 10
    const/4 v2, 0x1

    .line 11
    invoke-virtual {v0, v2}, Landroid/view/accessibility/AccessibilityNodeInfo;->setEnabled(Z)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, v2}, Landroid/view/accessibility/AccessibilityNodeInfo;->setFocusable(Z)V

    .line 15
    .line 16
    .line 17
    const-string v3, "android.view.View"

    .line 18
    .line 19
    invoke-virtual {v1, v3}, Lg1;->j(Ljava/lang/CharSequence;)V

    .line 20
    .line 21
    .line 22
    sget-object v3, Ldp0;->INVALID_PARENT_BOUNDS:Landroid/graphics/Rect;

    .line 23
    .line 24
    invoke-virtual {v1, v3}, Lg1;->i(Landroid/graphics/Rect;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, v3}, Landroid/view/accessibility/AccessibilityNodeInfo;->setBoundsInScreen(Landroid/graphics/Rect;)V

    .line 28
    .line 29
    .line 30
    iget-object v4, p0, Ldp0;->mHost:Landroid/view/View;

    .line 31
    .line 32
    invoke-virtual {v0, v4}, Landroid/view/accessibility/AccessibilityNodeInfo;->setParent(Landroid/view/View;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0, p1, v1}, Ldp0;->onPopulateNodeForVirtualView(ILg1;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v1}, Lg1;->h()Ljava/lang/CharSequence;

    .line 39
    .line 40
    .line 41
    move-result-object v4

    .line 42
    const/4 v5, 0x0

    .line 43
    if-nez v4, :cond_0

    .line 44
    .line 45
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->getContentDescription()Ljava/lang/CharSequence;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    if-nez v4, :cond_0

    .line 50
    .line 51
    const-string p0, "Callbacks must add text or a content description in populateNodeForVirtualViewId()"

    .line 52
    .line 53
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-object v5

    .line 57
    :cond_0
    iget-object v4, p0, Ldp0;->mTempParentRect:Landroid/graphics/Rect;

    .line 58
    .line 59
    invoke-virtual {v1, v4}, Lg1;->g(Landroid/graphics/Rect;)V

    .line 60
    .line 61
    .line 62
    iget-object v4, p0, Ldp0;->mTempParentRect:Landroid/graphics/Rect;

    .line 63
    .line 64
    invoke-virtual {v4, v3}, Landroid/graphics/Rect;->equals(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result v4

    .line 68
    if-nez v4, :cond_a

    .line 69
    .line 70
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->getActions()I

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    and-int/lit8 v6, v4, 0x40

    .line 75
    .line 76
    if-nez v6, :cond_9

    .line 77
    .line 78
    const/16 v6, 0x80

    .line 79
    .line 80
    and-int/2addr v4, v6

    .line 81
    if-nez v4, :cond_8

    .line 82
    .line 83
    iget-object v4, p0, Ldp0;->mHost:Landroid/view/View;

    .line 84
    .line 85
    invoke-virtual {v4}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 86
    .line 87
    .line 88
    move-result-object v4

    .line 89
    invoke-virtual {v4}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    invoke-virtual {v0, v4}, Landroid/view/accessibility/AccessibilityNodeInfo;->setPackageName(Ljava/lang/CharSequence;)V

    .line 94
    .line 95
    .line 96
    iget-object v4, p0, Ldp0;->mHost:Landroid/view/View;

    .line 97
    .line 98
    iput p1, v1, Lg1;->b:I

    .line 99
    .line 100
    invoke-virtual {v0, v4, p1}, Landroid/view/accessibility/AccessibilityNodeInfo;->setSource(Landroid/view/View;I)V

    .line 101
    .line 102
    .line 103
    iget v4, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 104
    .line 105
    const/4 v5, 0x0

    .line 106
    if-ne v4, p1, :cond_1

    .line 107
    .line 108
    invoke-virtual {v0, v2}, Landroid/view/accessibility/AccessibilityNodeInfo;->setAccessibilityFocused(Z)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v1, v6}, Lg1;->a(I)V

    .line 112
    .line 113
    .line 114
    goto :goto_0

    .line 115
    :cond_1
    invoke-virtual {v0, v5}, Landroid/view/accessibility/AccessibilityNodeInfo;->setAccessibilityFocused(Z)V

    .line 116
    .line 117
    .line 118
    const/16 v4, 0x40

    .line 119
    .line 120
    invoke-virtual {v1, v4}, Lg1;->a(I)V

    .line 121
    .line 122
    .line 123
    :goto_0
    iget v4, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 124
    .line 125
    if-ne v4, p1, :cond_2

    .line 126
    .line 127
    move p1, v2

    .line 128
    goto :goto_1

    .line 129
    :cond_2
    move p1, v5

    .line 130
    :goto_1
    if-eqz p1, :cond_3

    .line 131
    .line 132
    const/4 v4, 0x2

    .line 133
    invoke-virtual {v1, v4}, Lg1;->a(I)V

    .line 134
    .line 135
    .line 136
    goto :goto_2

    .line 137
    :cond_3
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->isFocusable()Z

    .line 138
    .line 139
    .line 140
    move-result v4

    .line 141
    if-eqz v4, :cond_4

    .line 142
    .line 143
    invoke-virtual {v1, v2}, Lg1;->a(I)V

    .line 144
    .line 145
    .line 146
    :cond_4
    :goto_2
    invoke-virtual {v0, p1}, Landroid/view/accessibility/AccessibilityNodeInfo;->setFocused(Z)V

    .line 147
    .line 148
    .line 149
    iget-object p1, p0, Ldp0;->mHost:Landroid/view/View;

    .line 150
    .line 151
    iget-object v4, p0, Ldp0;->mTempGlobalRect:[I

    .line 152
    .line 153
    invoke-virtual {p1, v4}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 154
    .line 155
    .line 156
    iget-object p1, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 157
    .line 158
    invoke-virtual {v0, p1}, Landroid/view/accessibility/AccessibilityNodeInfo;->getBoundsInScreen(Landroid/graphics/Rect;)V

    .line 159
    .line 160
    .line 161
    iget-object p1, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 162
    .line 163
    invoke-virtual {p1, v3}, Landroid/graphics/Rect;->equals(Ljava/lang/Object;)Z

    .line 164
    .line 165
    .line 166
    move-result p1

    .line 167
    if-eqz p1, :cond_5

    .line 168
    .line 169
    iget-object p1, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 170
    .line 171
    invoke-virtual {v1, p1}, Lg1;->g(Landroid/graphics/Rect;)V

    .line 172
    .line 173
    .line 174
    iget-object p1, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 175
    .line 176
    iget-object v3, p0, Ldp0;->mTempGlobalRect:[I

    .line 177
    .line 178
    aget v3, v3, v5

    .line 179
    .line 180
    iget-object v4, p0, Ldp0;->mHost:Landroid/view/View;

    .line 181
    .line 182
    invoke-virtual {v4}, Landroid/view/View;->getScrollX()I

    .line 183
    .line 184
    .line 185
    move-result v4

    .line 186
    sub-int/2addr v3, v4

    .line 187
    iget-object v4, p0, Ldp0;->mTempGlobalRect:[I

    .line 188
    .line 189
    aget v4, v4, v2

    .line 190
    .line 191
    iget-object v6, p0, Ldp0;->mHost:Landroid/view/View;

    .line 192
    .line 193
    invoke-virtual {v6}, Landroid/view/View;->getScrollY()I

    .line 194
    .line 195
    .line 196
    move-result v6

    .line 197
    sub-int/2addr v4, v6

    .line 198
    invoke-virtual {p1, v3, v4}, Landroid/graphics/Rect;->offset(II)V

    .line 199
    .line 200
    .line 201
    :cond_5
    iget-object p1, p0, Ldp0;->mHost:Landroid/view/View;

    .line 202
    .line 203
    iget-object v3, p0, Ldp0;->mTempVisibleRect:Landroid/graphics/Rect;

    .line 204
    .line 205
    invoke-virtual {p1, v3}, Landroid/view/View;->getLocalVisibleRect(Landroid/graphics/Rect;)Z

    .line 206
    .line 207
    .line 208
    move-result p1

    .line 209
    if-eqz p1, :cond_7

    .line 210
    .line 211
    iget-object p1, p0, Ldp0;->mTempVisibleRect:Landroid/graphics/Rect;

    .line 212
    .line 213
    iget-object v3, p0, Ldp0;->mTempGlobalRect:[I

    .line 214
    .line 215
    aget v3, v3, v5

    .line 216
    .line 217
    iget-object v4, p0, Ldp0;->mHost:Landroid/view/View;

    .line 218
    .line 219
    invoke-virtual {v4}, Landroid/view/View;->getScrollX()I

    .line 220
    .line 221
    .line 222
    move-result v4

    .line 223
    sub-int/2addr v3, v4

    .line 224
    iget-object v4, p0, Ldp0;->mTempGlobalRect:[I

    .line 225
    .line 226
    aget v4, v4, v2

    .line 227
    .line 228
    iget-object v5, p0, Ldp0;->mHost:Landroid/view/View;

    .line 229
    .line 230
    invoke-virtual {v5}, Landroid/view/View;->getScrollY()I

    .line 231
    .line 232
    .line 233
    move-result v5

    .line 234
    sub-int/2addr v4, v5

    .line 235
    invoke-virtual {p1, v3, v4}, Landroid/graphics/Rect;->offset(II)V

    .line 236
    .line 237
    .line 238
    iget-object p1, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 239
    .line 240
    iget-object v3, p0, Ldp0;->mTempVisibleRect:Landroid/graphics/Rect;

    .line 241
    .line 242
    invoke-virtual {p1, v3}, Landroid/graphics/Rect;->intersect(Landroid/graphics/Rect;)Z

    .line 243
    .line 244
    .line 245
    move-result p1

    .line 246
    if-eqz p1, :cond_7

    .line 247
    .line 248
    iget-object p1, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 249
    .line 250
    invoke-virtual {v0, p1}, Landroid/view/accessibility/AccessibilityNodeInfo;->setBoundsInScreen(Landroid/graphics/Rect;)V

    .line 251
    .line 252
    .line 253
    iget-object p1, p0, Ldp0;->mTempScreenRect:Landroid/graphics/Rect;

    .line 254
    .line 255
    if-eqz p1, :cond_7

    .line 256
    .line 257
    invoke-virtual {p1}, Landroid/graphics/Rect;->isEmpty()Z

    .line 258
    .line 259
    .line 260
    move-result p1

    .line 261
    if-nez p1, :cond_7

    .line 262
    .line 263
    iget-object p1, p0, Ldp0;->mHost:Landroid/view/View;

    .line 264
    .line 265
    invoke-virtual {p1}, Landroid/view/View;->getWindowVisibility()I

    .line 266
    .line 267
    .line 268
    move-result p1

    .line 269
    if-nez p1, :cond_7

    .line 270
    .line 271
    iget-object p0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 272
    .line 273
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 274
    .line 275
    .line 276
    move-result-object p0

    .line 277
    :goto_3
    instance-of p1, p0, Landroid/view/View;

    .line 278
    .line 279
    if-eqz p1, :cond_6

    .line 280
    .line 281
    check-cast p0, Landroid/view/View;

    .line 282
    .line 283
    invoke-virtual {p0}, Landroid/view/View;->getAlpha()F

    .line 284
    .line 285
    .line 286
    move-result p1

    .line 287
    const/4 v0, 0x0

    .line 288
    cmpg-float p1, p1, v0

    .line 289
    .line 290
    if-lez p1, :cond_7

    .line 291
    .line 292
    invoke-virtual {p0}, Landroid/view/View;->getVisibility()I

    .line 293
    .line 294
    .line 295
    move-result p1

    .line 296
    if-nez p1, :cond_7

    .line 297
    .line 298
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 299
    .line 300
    .line 301
    move-result-object p0

    .line 302
    goto :goto_3

    .line 303
    :cond_6
    if-eqz p0, :cond_7

    .line 304
    .line 305
    iget-object p0, v1, Lg1;->a:Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 306
    .line 307
    invoke-virtual {p0, v2}, Landroid/view/accessibility/AccessibilityNodeInfo;->setVisibleToUser(Z)V

    .line 308
    .line 309
    .line 310
    :cond_7
    return-object v1

    .line 311
    :cond_8
    const-string p0, "Callbacks must not add ACTION_CLEAR_ACCESSIBILITY_FOCUS in populateNodeForVirtualViewId()"

    .line 312
    .line 313
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 314
    .line 315
    .line 316
    return-object v5

    .line 317
    :cond_9
    const-string p0, "Callbacks must not add ACTION_ACCESSIBILITY_FOCUS in populateNodeForVirtualViewId()"

    .line 318
    .line 319
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 320
    .line 321
    .line 322
    return-object v5

    .line 323
    :cond_a
    const-string p0, "Callbacks must set parent bounds in populateNodeForVirtualViewId()"

    .line 324
    .line 325
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 326
    .line 327
    .line 328
    return-object v5
.end method

.method public final c(ILandroid/graphics/Rect;)Z
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    new-instance v3, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, v3}, Ldp0;->getVisibleVirtualViews(Ljava/util/List;)V

    .line 13
    .line 14
    .line 15
    new-instance v4, Lvn2;

    .line 16
    .line 17
    const/4 v5, 0x0

    .line 18
    invoke-direct {v4, v5}, Lvn2;-><init>(I)V

    .line 19
    .line 20
    .line 21
    move v6, v5

    .line 22
    :goto_0
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 23
    .line 24
    .line 25
    move-result v7

    .line 26
    if-ge v6, v7, :cond_0

    .line 27
    .line 28
    invoke-virtual {v0, v6}, Ldp0;->b(I)Lg1;

    .line 29
    .line 30
    .line 31
    move-result-object v7

    .line 32
    invoke-virtual {v4, v6, v7}, Lvn2;->b(ILjava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    add-int/lit8 v6, v6, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    iget v3, v0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 39
    .line 40
    const/high16 v7, -0x80000000

    .line 41
    .line 42
    if-ne v3, v7, :cond_1

    .line 43
    .line 44
    const/4 v3, 0x0

    .line 45
    goto :goto_1

    .line 46
    :cond_1
    invoke-static {v4, v3}, Lwi3;->a(Lvn2;I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    check-cast v3, Lg1;

    .line 51
    .line 52
    :goto_1
    const/4 v8, 0x2

    .line 53
    const/4 v9, -0x1

    .line 54
    const/4 v10, 0x1

    .line 55
    if-eq v1, v10, :cond_10

    .line 56
    .line 57
    if-eq v1, v8, :cond_10

    .line 58
    .line 59
    const/16 v8, 0x82

    .line 60
    .line 61
    const/16 v11, 0x42

    .line 62
    .line 63
    const/16 v12, 0x21

    .line 64
    .line 65
    const/16 v13, 0x11

    .line 66
    .line 67
    if-eq v1, v13, :cond_2

    .line 68
    .line 69
    if-eq v1, v12, :cond_2

    .line 70
    .line 71
    if-eq v1, v11, :cond_2

    .line 72
    .line 73
    if-eq v1, v8, :cond_2

    .line 74
    .line 75
    const-string v0, "direction must be one of {FOCUS_FORWARD, FOCUS_BACKWARD, FOCUS_UP, FOCUS_DOWN, FOCUS_LEFT, FOCUS_RIGHT}."

    .line 76
    .line 77
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    return v5

    .line 81
    :cond_2
    new-instance v14, Landroid/graphics/Rect;

    .line 82
    .line 83
    invoke-direct {v14}, Landroid/graphics/Rect;-><init>()V

    .line 84
    .line 85
    .line 86
    iget v15, v0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 87
    .line 88
    const-string v16, "direction must be one of {FOCUS_UP, FOCUS_DOWN, FOCUS_LEFT, FOCUS_RIGHT}."

    .line 89
    .line 90
    if-eq v15, v7, :cond_3

    .line 91
    .line 92
    invoke-virtual {v0, v15}, Ldp0;->obtainAccessibilityNodeInfo(I)Lg1;

    .line 93
    .line 94
    .line 95
    move-result-object v2

    .line 96
    invoke-virtual {v2, v14}, Lg1;->g(Landroid/graphics/Rect;)V

    .line 97
    .line 98
    .line 99
    goto :goto_2

    .line 100
    :cond_3
    if-eqz v2, :cond_4

    .line 101
    .line 102
    invoke-virtual {v14, v2}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V

    .line 103
    .line 104
    .line 105
    goto :goto_2

    .line 106
    :cond_4
    iget-object v2, v0, Ldp0;->mHost:Landroid/view/View;

    .line 107
    .line 108
    invoke-virtual {v2}, Landroid/view/View;->getWidth()I

    .line 109
    .line 110
    .line 111
    move-result v15

    .line 112
    invoke-virtual {v2}, Landroid/view/View;->getHeight()I

    .line 113
    .line 114
    .line 115
    move-result v2

    .line 116
    if-eq v1, v13, :cond_8

    .line 117
    .line 118
    if-eq v1, v12, :cond_7

    .line 119
    .line 120
    if-eq v1, v11, :cond_6

    .line 121
    .line 122
    if-ne v1, v8, :cond_5

    .line 123
    .line 124
    invoke-virtual {v14, v5, v9, v15, v9}, Landroid/graphics/Rect;->set(IIII)V

    .line 125
    .line 126
    .line 127
    goto :goto_2

    .line 128
    :cond_5
    invoke-static/range {v16 .. v16}, Lkk;->h(Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    return v5

    .line 132
    :cond_6
    invoke-virtual {v14, v9, v5, v9, v2}, Landroid/graphics/Rect;->set(IIII)V

    .line 133
    .line 134
    .line 135
    goto :goto_2

    .line 136
    :cond_7
    invoke-virtual {v14, v5, v2, v15, v2}, Landroid/graphics/Rect;->set(IIII)V

    .line 137
    .line 138
    .line 139
    goto :goto_2

    .line 140
    :cond_8
    invoke-virtual {v14, v15, v5, v15, v2}, Landroid/graphics/Rect;->set(IIII)V

    .line 141
    .line 142
    .line 143
    :goto_2
    sget-object v2, Ldp0;->SPARSE_VALUES_ADAPTER:Llu0;

    .line 144
    .line 145
    sget-object v15, Ldp0;->NODE_ADAPTER:Lku0;

    .line 146
    .line 147
    new-instance v6, Landroid/graphics/Rect;

    .line 148
    .line 149
    invoke-direct {v6, v14}, Landroid/graphics/Rect;-><init>(Landroid/graphics/Rect;)V

    .line 150
    .line 151
    .line 152
    if-eq v1, v13, :cond_c

    .line 153
    .line 154
    if-eq v1, v12, :cond_b

    .line 155
    .line 156
    if-eq v1, v11, :cond_a

    .line 157
    .line 158
    if-ne v1, v8, :cond_9

    .line 159
    .line 160
    invoke-virtual {v14}, Landroid/graphics/Rect;->height()I

    .line 161
    .line 162
    .line 163
    move-result v8

    .line 164
    add-int/2addr v8, v10

    .line 165
    neg-int v8, v8

    .line 166
    invoke-virtual {v6, v5, v8}, Landroid/graphics/Rect;->offset(II)V

    .line 167
    .line 168
    .line 169
    goto :goto_3

    .line 170
    :cond_9
    invoke-static/range {v16 .. v16}, Lkk;->h(Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    return v5

    .line 174
    :cond_a
    invoke-virtual {v14}, Landroid/graphics/Rect;->width()I

    .line 175
    .line 176
    .line 177
    move-result v8

    .line 178
    add-int/2addr v8, v10

    .line 179
    neg-int v8, v8

    .line 180
    invoke-virtual {v6, v8, v5}, Landroid/graphics/Rect;->offset(II)V

    .line 181
    .line 182
    .line 183
    goto :goto_3

    .line 184
    :cond_b
    invoke-virtual {v14}, Landroid/graphics/Rect;->height()I

    .line 185
    .line 186
    .line 187
    move-result v8

    .line 188
    add-int/2addr v8, v10

    .line 189
    invoke-virtual {v6, v5, v8}, Landroid/graphics/Rect;->offset(II)V

    .line 190
    .line 191
    .line 192
    goto :goto_3

    .line 193
    :cond_c
    invoke-virtual {v14}, Landroid/graphics/Rect;->width()I

    .line 194
    .line 195
    .line 196
    move-result v8

    .line 197
    add-int/2addr v8, v10

    .line 198
    invoke-virtual {v6, v8, v5}, Landroid/graphics/Rect;->offset(II)V

    .line 199
    .line 200
    .line 201
    :goto_3
    check-cast v2, Lfw1;

    .line 202
    .line 203
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 204
    .line 205
    .line 206
    invoke-virtual {v4}, Lvn2;->c()I

    .line 207
    .line 208
    .line 209
    move-result v2

    .line 210
    new-instance v8, Landroid/graphics/Rect;

    .line 211
    .line 212
    invoke-direct {v8}, Landroid/graphics/Rect;-><init>()V

    .line 213
    .line 214
    .line 215
    move v10, v5

    .line 216
    const/16 v17, 0x0

    .line 217
    .line 218
    :goto_4
    if-ge v10, v2, :cond_f

    .line 219
    .line 220
    invoke-virtual {v4, v10}, Lvn2;->d(I)Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    move-result-object v11

    .line 224
    check-cast v11, Lg1;

    .line 225
    .line 226
    if-eq v11, v3, :cond_e

    .line 227
    .line 228
    move-object v12, v15

    .line 229
    check-cast v12, Lew1;

    .line 230
    .line 231
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 232
    .line 233
    .line 234
    invoke-virtual {v11, v8}, Lg1;->g(Landroid/graphics/Rect;)V

    .line 235
    .line 236
    .line 237
    invoke-static {v1, v14, v8}, Lf14;->c(ILandroid/graphics/Rect;Landroid/graphics/Rect;)Z

    .line 238
    .line 239
    .line 240
    move-result v12

    .line 241
    if-eqz v12, :cond_e

    .line 242
    .line 243
    invoke-static {v1, v14, v6}, Lf14;->c(ILandroid/graphics/Rect;Landroid/graphics/Rect;)Z

    .line 244
    .line 245
    .line 246
    move-result v12

    .line 247
    if-eqz v12, :cond_d

    .line 248
    .line 249
    invoke-static {v1, v14, v8, v6}, Lf14;->a(ILandroid/graphics/Rect;Landroid/graphics/Rect;Landroid/graphics/Rect;)Z

    .line 250
    .line 251
    .line 252
    move-result v12

    .line 253
    if-nez v12, :cond_d

    .line 254
    .line 255
    invoke-static {v1, v14, v6, v8}, Lf14;->a(ILandroid/graphics/Rect;Landroid/graphics/Rect;Landroid/graphics/Rect;)Z

    .line 256
    .line 257
    .line 258
    move-result v12

    .line 259
    if-nez v12, :cond_e

    .line 260
    .line 261
    invoke-static {v1, v14, v8}, Lf14;->d(ILandroid/graphics/Rect;Landroid/graphics/Rect;)I

    .line 262
    .line 263
    .line 264
    move-result v12

    .line 265
    invoke-static {v1, v14, v8}, Lf14;->e(ILandroid/graphics/Rect;Landroid/graphics/Rect;)I

    .line 266
    .line 267
    .line 268
    move-result v13

    .line 269
    mul-int/lit8 v16, v12, 0xd

    .line 270
    .line 271
    mul-int v16, v16, v12

    .line 272
    .line 273
    mul-int/2addr v13, v13

    .line 274
    add-int v13, v13, v16

    .line 275
    .line 276
    invoke-static {v1, v14, v6}, Lf14;->d(ILandroid/graphics/Rect;Landroid/graphics/Rect;)I

    .line 277
    .line 278
    .line 279
    move-result v12

    .line 280
    invoke-static {v1, v14, v6}, Lf14;->e(ILandroid/graphics/Rect;Landroid/graphics/Rect;)I

    .line 281
    .line 282
    .line 283
    move-result v16

    .line 284
    mul-int/lit8 v18, v12, 0xd

    .line 285
    .line 286
    mul-int v18, v18, v12

    .line 287
    .line 288
    mul-int v16, v16, v16

    .line 289
    .line 290
    add-int v12, v16, v18

    .line 291
    .line 292
    if-ge v13, v12, :cond_e

    .line 293
    .line 294
    :cond_d
    invoke-virtual {v6, v8}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V

    .line 295
    .line 296
    .line 297
    move-object/from16 v17, v11

    .line 298
    .line 299
    :cond_e
    add-int/lit8 v10, v10, 0x1

    .line 300
    .line 301
    goto :goto_4

    .line 302
    :cond_f
    :goto_5
    move-object/from16 v1, v17

    .line 303
    .line 304
    goto/16 :goto_a

    .line 305
    .line 306
    :cond_10
    iget-object v2, v0, Ldp0;->mHost:Landroid/view/View;

    .line 307
    .line 308
    sget-object v6, Lu63;->a:Ljava/util/WeakHashMap;

    .line 309
    .line 310
    invoke-virtual {v2}, Landroid/view/View;->getLayoutDirection()I

    .line 311
    .line 312
    .line 313
    move-result v2

    .line 314
    if-ne v2, v10, :cond_11

    .line 315
    .line 316
    move v2, v10

    .line 317
    goto :goto_6

    .line 318
    :cond_11
    move v2, v5

    .line 319
    :goto_6
    sget-object v6, Ldp0;->SPARSE_VALUES_ADAPTER:Llu0;

    .line 320
    .line 321
    sget-object v11, Ldp0;->NODE_ADAPTER:Lku0;

    .line 322
    .line 323
    check-cast v6, Lfw1;

    .line 324
    .line 325
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 326
    .line 327
    .line 328
    invoke-virtual {v4}, Lvn2;->c()I

    .line 329
    .line 330
    .line 331
    move-result v6

    .line 332
    new-instance v12, Ljava/util/ArrayList;

    .line 333
    .line 334
    invoke-direct {v12, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 335
    .line 336
    .line 337
    move v13, v5

    .line 338
    :goto_7
    if-ge v13, v6, :cond_12

    .line 339
    .line 340
    invoke-virtual {v4, v13}, Lvn2;->d(I)Ljava/lang/Object;

    .line 341
    .line 342
    .line 343
    move-result-object v14

    .line 344
    check-cast v14, Lg1;

    .line 345
    .line 346
    invoke-virtual {v12, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 347
    .line 348
    .line 349
    add-int/lit8 v13, v13, 0x1

    .line 350
    .line 351
    goto :goto_7

    .line 352
    :cond_12
    new-instance v6, Lmu0;

    .line 353
    .line 354
    invoke-direct {v6, v2, v11}, Lmu0;-><init>(ZLku0;)V

    .line 355
    .line 356
    .line 357
    invoke-static {v12, v6}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 358
    .line 359
    .line 360
    if-eq v1, v10, :cond_15

    .line 361
    .line 362
    if-ne v1, v8, :cond_14

    .line 363
    .line 364
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 365
    .line 366
    .line 367
    move-result v1

    .line 368
    if-nez v3, :cond_13

    .line 369
    .line 370
    move v2, v9

    .line 371
    goto :goto_8

    .line 372
    :cond_13
    invoke-virtual {v12, v3}, Ljava/util/ArrayList;->lastIndexOf(Ljava/lang/Object;)I

    .line 373
    .line 374
    .line 375
    move-result v2

    .line 376
    :goto_8
    add-int/2addr v2, v10

    .line 377
    if-ge v2, v1, :cond_17

    .line 378
    .line 379
    invoke-virtual {v12, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 380
    .line 381
    .line 382
    move-result-object v6

    .line 383
    goto :goto_9

    .line 384
    :cond_14
    const-string v0, "direction must be one of {FOCUS_FORWARD, FOCUS_BACKWARD}."

    .line 385
    .line 386
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 387
    .line 388
    .line 389
    return v5

    .line 390
    :cond_15
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 391
    .line 392
    .line 393
    move-result v1

    .line 394
    if-eqz v3, :cond_16

    .line 395
    .line 396
    invoke-virtual {v12, v3}, Ljava/util/ArrayList;->indexOf(Ljava/lang/Object;)I

    .line 397
    .line 398
    .line 399
    move-result v1

    .line 400
    :cond_16
    sub-int/2addr v1, v10

    .line 401
    if-ltz v1, :cond_17

    .line 402
    .line 403
    invoke-virtual {v12, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 404
    .line 405
    .line 406
    move-result-object v6

    .line 407
    goto :goto_9

    .line 408
    :cond_17
    const/4 v6, 0x0

    .line 409
    :goto_9
    move-object/from16 v17, v6

    .line 410
    .line 411
    check-cast v17, Lg1;

    .line 412
    .line 413
    goto :goto_5

    .line 414
    :goto_a
    if-eqz v1, :cond_1c

    .line 415
    .line 416
    iget-boolean v2, v4, Lvn2;->W:Z

    .line 417
    .line 418
    if-eqz v2, :cond_18

    .line 419
    .line 420
    invoke-static {v4}, Lwi3;->b(Lvn2;)V

    .line 421
    .line 422
    .line 423
    :cond_18
    iget v2, v4, Lvn2;->Z:I

    .line 424
    .line 425
    :goto_b
    if-ge v5, v2, :cond_1a

    .line 426
    .line 427
    iget-object v3, v4, Lvn2;->Y:[Ljava/lang/Object;

    .line 428
    .line 429
    aget-object v3, v3, v5

    .line 430
    .line 431
    if-ne v3, v1, :cond_19

    .line 432
    .line 433
    move v9, v5

    .line 434
    goto :goto_c

    .line 435
    :cond_19
    add-int/lit8 v5, v5, 0x1

    .line 436
    .line 437
    goto :goto_b

    .line 438
    :cond_1a
    :goto_c
    iget-boolean v1, v4, Lvn2;->W:Z

    .line 439
    .line 440
    if-eqz v1, :cond_1b

    .line 441
    .line 442
    invoke-static {v4}, Lwi3;->b(Lvn2;)V

    .line 443
    .line 444
    .line 445
    :cond_1b
    iget-object v1, v4, Lvn2;->X:[I

    .line 446
    .line 447
    aget v7, v1, v9

    .line 448
    .line 449
    :cond_1c
    invoke-virtual {v0, v7}, Ldp0;->requestKeyboardFocusForVirtualView(I)Z

    .line 450
    .line 451
    .line 452
    move-result v0

    .line 453
    return v0
.end method

.method public final clearKeyboardFocusForVirtualView(I)Z
    .locals 2

    .line 1
    iget v0, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eq v0, p1, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    const/high16 v0, -0x80000000

    .line 8
    .line 9
    iput v0, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 10
    .line 11
    invoke-virtual {p0, p1, v1}, Ldp0;->onVirtualViewKeyboardFocusChanged(IZ)V

    .line 12
    .line 13
    .line 14
    const/16 v0, 0x8

    .line 15
    .line 16
    invoke-virtual {p0, p1, v0}, Ldp0;->sendEventForVirtualView(II)Z

    .line 17
    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0
.end method

.method public final dispatchHoverEvent(Landroid/view/MotionEvent;)Z
    .locals 6

    .line 1
    iget-object v0, p0, Ldp0;->mManager:Landroid/view/accessibility/AccessibilityManager;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityManager;->isEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_3

    .line 8
    .line 9
    iget-object v0, p0, Ldp0;->mManager:Landroid/view/accessibility/AccessibilityManager;

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityManager;->isTouchExplorationEnabled()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_3

    .line 16
    .line 17
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getAction()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    const/4 v1, 0x7

    .line 22
    const/16 v2, 0x100

    .line 23
    .line 24
    const/16 v3, 0x80

    .line 25
    .line 26
    const/4 v4, 0x1

    .line 27
    const/high16 v5, -0x80000000

    .line 28
    .line 29
    if-eq v0, v1, :cond_0

    .line 30
    .line 31
    const/16 v1, 0x9

    .line 32
    .line 33
    if-eq v0, v1, :cond_0

    .line 34
    .line 35
    const/16 p1, 0xa

    .line 36
    .line 37
    if-ne v0, p1, :cond_3

    .line 38
    .line 39
    iget p1, p0, Ldp0;->mHoveredVirtualViewId:I

    .line 40
    .line 41
    if-eq p1, v5, :cond_3

    .line 42
    .line 43
    if-eq p1, v5, :cond_2

    .line 44
    .line 45
    iput v5, p0, Ldp0;->mHoveredVirtualViewId:I

    .line 46
    .line 47
    invoke-virtual {p0, v5, v3}, Ldp0;->sendEventForVirtualView(II)Z

    .line 48
    .line 49
    .line 50
    invoke-virtual {p0, p1, v2}, Ldp0;->sendEventForVirtualView(II)Z

    .line 51
    .line 52
    .line 53
    return v4

    .line 54
    :cond_0
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 59
    .line 60
    .line 61
    move-result p1

    .line 62
    invoke-virtual {p0, v0, p1}, Ldp0;->getVirtualViewAt(FF)I

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    iget v0, p0, Ldp0;->mHoveredVirtualViewId:I

    .line 67
    .line 68
    if-eq v0, p1, :cond_1

    .line 69
    .line 70
    iput p1, p0, Ldp0;->mHoveredVirtualViewId:I

    .line 71
    .line 72
    invoke-virtual {p0, p1, v3}, Ldp0;->sendEventForVirtualView(II)Z

    .line 73
    .line 74
    .line 75
    invoke-virtual {p0, v0, v2}, Ldp0;->sendEventForVirtualView(II)Z

    .line 76
    .line 77
    .line 78
    :cond_1
    if-eq p1, v5, :cond_3

    .line 79
    .line 80
    :cond_2
    return v4

    .line 81
    :cond_3
    const/4 p0, 0x0

    .line 82
    return p0
.end method

.method public final dispatchKeyEvent(Landroid/view/KeyEvent;)Z
    .locals 6

    .line 1
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getAction()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    if-eq v0, v2, :cond_8

    .line 8
    .line 9
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/16 v3, 0x3d

    .line 14
    .line 15
    const/4 v4, 0x0

    .line 16
    if-eq v0, v3, :cond_6

    .line 17
    .line 18
    const/16 v3, 0x42

    .line 19
    .line 20
    if-eq v0, v3, :cond_4

    .line 21
    .line 22
    packed-switch v0, :pswitch_data_0

    .line 23
    .line 24
    .line 25
    goto :goto_2

    .line 26
    :pswitch_0
    invoke-virtual {p1}, Landroid/view/KeyEvent;->hasNoModifiers()Z

    .line 27
    .line 28
    .line 29
    move-result v5

    .line 30
    if-eqz v5, :cond_8

    .line 31
    .line 32
    const/16 v5, 0x13

    .line 33
    .line 34
    if-eq v0, v5, :cond_1

    .line 35
    .line 36
    const/16 v5, 0x15

    .line 37
    .line 38
    if-eq v0, v5, :cond_0

    .line 39
    .line 40
    const/16 v5, 0x16

    .line 41
    .line 42
    if-eq v0, v5, :cond_2

    .line 43
    .line 44
    const/16 v3, 0x82

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_0
    const/16 v3, 0x11

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_1
    const/16 v3, 0x21

    .line 51
    .line 52
    :cond_2
    :goto_0
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getRepeatCount()I

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    add-int/2addr p1, v2

    .line 57
    move v0, v1

    .line 58
    :goto_1
    if-ge v1, p1, :cond_3

    .line 59
    .line 60
    invoke-virtual {p0, v3, v4}, Ldp0;->c(ILandroid/graphics/Rect;)Z

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    if-eqz v5, :cond_3

    .line 65
    .line 66
    add-int/lit8 v1, v1, 0x1

    .line 67
    .line 68
    move v0, v2

    .line 69
    goto :goto_1

    .line 70
    :cond_3
    return v0

    .line 71
    :cond_4
    :pswitch_1
    invoke-virtual {p1}, Landroid/view/KeyEvent;->hasNoModifiers()Z

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    if-eqz v0, :cond_8

    .line 76
    .line 77
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getRepeatCount()I

    .line 78
    .line 79
    .line 80
    move-result p1

    .line 81
    if-nez p1, :cond_8

    .line 82
    .line 83
    iget p1, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 84
    .line 85
    const/high16 v0, -0x80000000

    .line 86
    .line 87
    if-eq p1, v0, :cond_5

    .line 88
    .line 89
    const/16 v0, 0x10

    .line 90
    .line 91
    invoke-virtual {p0, p1, v0, v4}, Ldp0;->onPerformActionForVirtualView(IILandroid/os/Bundle;)Z

    .line 92
    .line 93
    .line 94
    :cond_5
    return v2

    .line 95
    :cond_6
    invoke-virtual {p1}, Landroid/view/KeyEvent;->hasNoModifiers()Z

    .line 96
    .line 97
    .line 98
    move-result v0

    .line 99
    if-eqz v0, :cond_7

    .line 100
    .line 101
    const/4 p1, 0x2

    .line 102
    invoke-virtual {p0, p1, v4}, Ldp0;->c(ILandroid/graphics/Rect;)Z

    .line 103
    .line 104
    .line 105
    move-result p0

    .line 106
    return p0

    .line 107
    :cond_7
    invoke-virtual {p1, v2}, Landroid/view/KeyEvent;->hasModifiers(I)Z

    .line 108
    .line 109
    .line 110
    move-result p1

    .line 111
    if-eqz p1, :cond_8

    .line 112
    .line 113
    invoke-virtual {p0, v2, v4}, Ldp0;->c(ILandroid/graphics/Rect;)Z

    .line 114
    .line 115
    .line 116
    move-result p0

    .line 117
    return p0

    .line 118
    :cond_8
    :goto_2
    return v1

    .line 119
    :pswitch_data_0
    .packed-switch 0x13
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public final getAccessibilityFocusedVirtualViewId()I
    .locals 0

    .line 1
    iget p0, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 2
    .line 3
    return p0
.end method

.method public getAccessibilityNodeProvider(Landroid/view/View;)Lj1;
    .locals 0

    .line 1
    iget-object p1, p0, Ldp0;->mNodeProvider:Lcp0;

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    new-instance p1, Lcp0;

    .line 6
    .line 7
    invoke-direct {p1, p0}, Lcp0;-><init>(Ldp0;)V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Ldp0;->mNodeProvider:Lcp0;

    .line 11
    .line 12
    :cond_0
    return-object p1
.end method

.method public getFocusedVirtualView()I
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    invoke-virtual {p0}, Ldp0;->getAccessibilityFocusedVirtualViewId()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final getKeyboardFocusedVirtualViewId()I
    .locals 0

    .line 1
    iget p0, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 2
    .line 3
    return p0
.end method

.method public abstract getVirtualViewAt(FF)I
.end method

.method public abstract getVisibleVirtualViews(Ljava/util/List;)V
.end method

.method public final invalidateRoot()V
    .locals 2

    .line 1
    const/4 v0, -0x1

    .line 2
    const/4 v1, 0x1

    .line 3
    invoke-virtual {p0, v0, v1}, Ldp0;->invalidateVirtualView(II)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final invalidateVirtualView(I)V
    .locals 1

    const/4 v0, 0x0

    .line 36
    invoke-virtual {p0, p1, v0}, Ldp0;->invalidateVirtualView(II)V

    return-void
.end method

.method public final invalidateVirtualView(II)V
    .locals 2

    .line 1
    const/high16 v0, -0x80000000

    .line 2
    .line 3
    if-eq p1, v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Ldp0;->mManager:Landroid/view/accessibility/AccessibilityManager;

    .line 6
    .line 7
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityManager;->isEnabled()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget-object v0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 14
    .line 15
    invoke-virtual {v0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    const/16 v1, 0x800

    .line 22
    .line 23
    invoke-virtual {p0, p1, v1}, Ldp0;->a(II)Landroid/view/accessibility/AccessibilityEvent;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    invoke-virtual {p1, p2}, Landroid/view/accessibility/AccessibilityEvent;->setContentChangeTypes(I)V

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 31
    .line 32
    invoke-interface {v0, p0, p1}, Landroid/view/ViewParent;->requestSendAccessibilityEvent(Landroid/view/View;Landroid/view/accessibility/AccessibilityEvent;)Z

    .line 33
    .line 34
    .line 35
    :cond_0
    return-void
.end method

.method public obtainAccessibilityNodeInfo(I)Lg1;
    .locals 6

    .line 1
    const/4 v0, -0x1

    .line 2
    if-ne p1, v0, :cond_2

    .line 3
    .line 4
    iget-object p1, p0, Ldp0;->mHost:Landroid/view/View;

    .line 5
    .line 6
    invoke-static {p1}, Landroid/view/accessibility/AccessibilityNodeInfo;->obtain(Landroid/view/View;)Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    new-instance v0, Lg1;

    .line 11
    .line 12
    invoke-direct {v0, p1}, Lg1;-><init>(Landroid/view/accessibility/AccessibilityNodeInfo;)V

    .line 13
    .line 14
    .line 15
    iget-object v1, p0, Ldp0;->mHost:Landroid/view/View;

    .line 16
    .line 17
    sget-object v2, Lu63;->a:Ljava/util/WeakHashMap;

    .line 18
    .line 19
    invoke-virtual {v1, p1}, Landroid/view/View;->onInitializeAccessibilityNodeInfo(Landroid/view/accessibility/AccessibilityNodeInfo;)V

    .line 20
    .line 21
    .line 22
    new-instance v1, Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, v1}, Ldp0;->getVisibleVirtualViews(Ljava/util/List;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p1}, Landroid/view/accessibility/AccessibilityNodeInfo;->getChildCount()I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-lez p1, :cond_0

    .line 35
    .line 36
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    if-lez p1, :cond_0

    .line 41
    .line 42
    const-string p0, "Views cannot have both real and virtual children"

    .line 43
    .line 44
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    const/4 p0, 0x0

    .line 48
    return-object p0

    .line 49
    :cond_0
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 50
    .line 51
    .line 52
    move-result p1

    .line 53
    const/4 v2, 0x0

    .line 54
    :goto_0
    if-ge v2, p1, :cond_1

    .line 55
    .line 56
    iget-object v3, p0, Ldp0;->mHost:Landroid/view/View;

    .line 57
    .line 58
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v4

    .line 62
    check-cast v4, Ljava/lang/Integer;

    .line 63
    .line 64
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 65
    .line 66
    .line 67
    move-result v4

    .line 68
    iget-object v5, v0, Lg1;->a:Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 69
    .line 70
    invoke-virtual {v5, v3, v4}, Landroid/view/accessibility/AccessibilityNodeInfo;->addChild(Landroid/view/View;I)V

    .line 71
    .line 72
    .line 73
    add-int/lit8 v2, v2, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_1
    return-object v0

    .line 77
    :cond_2
    invoke-virtual {p0, p1}, Ldp0;->b(I)Lg1;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    return-object p0
.end method

.method public final onFocusChanged(ZILandroid/graphics/Rect;)V
    .locals 2

    .line 1
    iget v0, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 2
    .line 3
    const/high16 v1, -0x80000000

    .line 4
    .line 5
    if-eq v0, v1, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Ldp0;->clearKeyboardFocusForVirtualView(I)Z

    .line 8
    .line 9
    .line 10
    :cond_0
    if-eqz p1, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0, p2, p3}, Ldp0;->c(ILandroid/graphics/Rect;)Z

    .line 13
    .line 14
    .line 15
    :cond_1
    return-void
.end method

.method public onInitializeAccessibilityEvent(Landroid/view/View;Landroid/view/accessibility/AccessibilityEvent;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Lt0;->onInitializeAccessibilityEvent(Landroid/view/View;Landroid/view/accessibility/AccessibilityEvent;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p2}, Ldp0;->onPopulateEventForHost(Landroid/view/accessibility/AccessibilityEvent;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onInitializeAccessibilityNodeInfo(Landroid/view/View;Lg1;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Lt0;->onInitializeAccessibilityNodeInfo(Landroid/view/View;Lg1;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p2}, Ldp0;->onPopulateNodeForHost(Lg1;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public abstract onPerformActionForVirtualView(IILandroid/os/Bundle;)Z
.end method

.method public onPopulateEventForHost(Landroid/view/accessibility/AccessibilityEvent;)V
    .locals 0

    .line 1
    return-void
.end method

.method public onPopulateEventForVirtualView(ILandroid/view/accessibility/AccessibilityEvent;)V
    .locals 0

    .line 1
    return-void
.end method

.method public onPopulateNodeForHost(Lg1;)V
    .locals 0

    .line 1
    return-void
.end method

.method public abstract onPopulateNodeForVirtualView(ILg1;)V
.end method

.method public onVirtualViewKeyboardFocusChanged(IZ)V
    .locals 0

    .line 1
    return-void
.end method

.method public performAction(IILandroid/os/Bundle;)Z
    .locals 5

    .line 1
    const/4 v0, -0x1

    .line 2
    if-eq p1, v0, :cond_7

    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    if-eq p2, v0, :cond_6

    .line 6
    .line 7
    const/4 v1, 0x2

    .line 8
    if-eq p2, v1, :cond_5

    .line 9
    .line 10
    const/16 v1, 0x40

    .line 11
    .line 12
    const/4 v2, 0x0

    .line 13
    const/high16 v3, 0x10000

    .line 14
    .line 15
    const/high16 v4, -0x80000000

    .line 16
    .line 17
    if-eq p2, v1, :cond_2

    .line 18
    .line 19
    const/16 v1, 0x80

    .line 20
    .line 21
    if-eq p2, v1, :cond_0

    .line 22
    .line 23
    invoke-virtual {p0, p1, p2, p3}, Ldp0;->onPerformActionForVirtualView(IILandroid/os/Bundle;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    return p0

    .line 28
    :cond_0
    iget p2, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 29
    .line 30
    if-ne p2, p1, :cond_1

    .line 31
    .line 32
    iput v4, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 33
    .line 34
    iget-object p2, p0, Ldp0;->mHost:Landroid/view/View;

    .line 35
    .line 36
    invoke-virtual {p2}, Landroid/view/View;->invalidate()V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0, p1, v3}, Ldp0;->sendEventForVirtualView(II)Z

    .line 40
    .line 41
    .line 42
    return v0

    .line 43
    :cond_1
    return v2

    .line 44
    :cond_2
    iget-object p2, p0, Ldp0;->mManager:Landroid/view/accessibility/AccessibilityManager;

    .line 45
    .line 46
    invoke-virtual {p2}, Landroid/view/accessibility/AccessibilityManager;->isEnabled()Z

    .line 47
    .line 48
    .line 49
    move-result p2

    .line 50
    if-eqz p2, :cond_4

    .line 51
    .line 52
    iget-object p2, p0, Ldp0;->mManager:Landroid/view/accessibility/AccessibilityManager;

    .line 53
    .line 54
    invoke-virtual {p2}, Landroid/view/accessibility/AccessibilityManager;->isTouchExplorationEnabled()Z

    .line 55
    .line 56
    .line 57
    move-result p2

    .line 58
    if-eqz p2, :cond_4

    .line 59
    .line 60
    iget p2, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 61
    .line 62
    if-eq p2, p1, :cond_4

    .line 63
    .line 64
    if-eq p2, v4, :cond_3

    .line 65
    .line 66
    iput v4, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 67
    .line 68
    iget-object p3, p0, Ldp0;->mHost:Landroid/view/View;

    .line 69
    .line 70
    invoke-virtual {p3}, Landroid/view/View;->invalidate()V

    .line 71
    .line 72
    .line 73
    invoke-virtual {p0, p2, v3}, Ldp0;->sendEventForVirtualView(II)Z

    .line 74
    .line 75
    .line 76
    :cond_3
    iput p1, p0, Ldp0;->mAccessibilityFocusedVirtualViewId:I

    .line 77
    .line 78
    iget-object p2, p0, Ldp0;->mHost:Landroid/view/View;

    .line 79
    .line 80
    invoke-virtual {p2}, Landroid/view/View;->invalidate()V

    .line 81
    .line 82
    .line 83
    const p2, 0x8000

    .line 84
    .line 85
    .line 86
    invoke-virtual {p0, p1, p2}, Ldp0;->sendEventForVirtualView(II)Z

    .line 87
    .line 88
    .line 89
    return v0

    .line 90
    :cond_4
    return v2

    .line 91
    :cond_5
    invoke-virtual {p0, p1}, Ldp0;->clearKeyboardFocusForVirtualView(I)Z

    .line 92
    .line 93
    .line 94
    move-result p0

    .line 95
    return p0

    .line 96
    :cond_6
    invoke-virtual {p0, p1}, Ldp0;->requestKeyboardFocusForVirtualView(I)Z

    .line 97
    .line 98
    .line 99
    move-result p0

    .line 100
    return p0

    .line 101
    :cond_7
    iget-object p0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 102
    .line 103
    sget-object p1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 104
    .line 105
    invoke-virtual {p0, p2, p3}, Landroid/view/View;->performAccessibilityAction(ILandroid/os/Bundle;)Z

    .line 106
    .line 107
    .line 108
    move-result p0

    .line 109
    return p0
.end method

.method public final requestKeyboardFocusForVirtualView(I)Z
    .locals 2

    .line 1
    iget-object v0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/View;->isFocused()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    iget-object v0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/view/View;->requestFocus()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    return v1

    .line 19
    :cond_0
    iget v0, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 20
    .line 21
    if-ne v0, p1, :cond_1

    .line 22
    .line 23
    return v1

    .line 24
    :cond_1
    const/high16 v1, -0x80000000

    .line 25
    .line 26
    if-eq v0, v1, :cond_2

    .line 27
    .line 28
    invoke-virtual {p0, v0}, Ldp0;->clearKeyboardFocusForVirtualView(I)Z

    .line 29
    .line 30
    .line 31
    :cond_2
    iput p1, p0, Ldp0;->mKeyboardFocusedVirtualViewId:I

    .line 32
    .line 33
    const/4 v0, 0x1

    .line 34
    invoke-virtual {p0, p1, v0}, Ldp0;->onVirtualViewKeyboardFocusChanged(IZ)V

    .line 35
    .line 36
    .line 37
    const/16 v1, 0x8

    .line 38
    .line 39
    invoke-virtual {p0, p1, v1}, Ldp0;->sendEventForVirtualView(II)Z

    .line 40
    .line 41
    .line 42
    return v0
.end method

.method public final sendEventForVirtualView(II)Z
    .locals 2

    .line 1
    const/high16 v0, -0x80000000

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eq p1, v0, :cond_1

    .line 5
    .line 6
    iget-object v0, p0, Ldp0;->mManager:Landroid/view/accessibility/AccessibilityManager;

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/view/accessibility/AccessibilityManager;->isEnabled()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    iget-object v0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 15
    .line 16
    invoke-virtual {v0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    return v1

    .line 23
    :cond_0
    invoke-virtual {p0, p1, p2}, Ldp0;->a(II)Landroid/view/accessibility/AccessibilityEvent;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    iget-object p0, p0, Ldp0;->mHost:Landroid/view/View;

    .line 28
    .line 29
    invoke-interface {v0, p0, p1}, Landroid/view/ViewParent;->requestSendAccessibilityEvent(Landroid/view/View;Landroid/view/accessibility/AccessibilityEvent;)Z

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    return p0

    .line 34
    :cond_1
    return v1
.end method
